import { PREDEFINED_ROLES } from '../constants/roles.js';
import { ROLE_PERMISSION_MAP } from '../constants/role-permissions.js';
import Permission from '../models/permission.model.js';
import Role from '../models/role.model.js';

function haveSameObjectIds(currentIds, nextIds) {
  if (currentIds.length !== nextIds.length) return false;
  const currentSet = new Set(currentIds.map((id) => String(id)));
  return nextIds.every((id) => currentSet.has(String(id)));
}

export async function seedRoles() {
  const permissionDocs = await Permission.find({ isActive: true }).select('_id code').lean();
  const permissionIdByCode = new Map(permissionDocs.map((doc) => [doc.code, doc._id]));

  let created = 0;
  let updated = 0;
  let unchanged = 0;

  for (const roleDef of PREDEFINED_ROLES) {
    const mappedCodes = ROLE_PERMISSION_MAP[roleDef.code];
    if (!Array.isArray(mappedCodes)) {
      throw new Error(`Missing permission mapping for predefined role "${roleDef.code}"`);
    }

    const uniqueCodes = [...new Set(mappedCodes)];
    const missingCodes = uniqueCodes.filter((code) => !permissionIdByCode.has(code));
    if (missingCodes.length > 0) {
      throw new Error(
        `Role "${roleDef.code}" references unknown permissions: ${missingCodes.join(', ')}`
      );
    }

    const permissionIds = uniqueCodes.map((code) => permissionIdByCode.get(code));

    // Only match global predefined roles (departmentId: null); custom department roles
    // always carry a departmentId and are never modified or removed by reseeding.
    const existing = await Role.findOne({
      code: roleDef.code,
      departmentId: null,
    });

    if (!existing) {
      await Role.create({
        name: roleDef.name,
        code: roleDef.code,
        description: roleDef.description,
        type: roleDef.type,
        scopeType: roleDef.scopeType,
        permissions: permissionIds,
        isSystem: roleDef.isSystem,
        isTemplate: roleDef.isTemplate,
        departmentId: null,
        isActive: true,
      });
      created += 1;
      continue;
    }

    const needsUpdate =
      existing.name !== roleDef.name ||
      existing.description !== roleDef.description ||
      !haveSameObjectIds(existing.permissions, permissionIds);

    if (needsUpdate) {
      existing.name = roleDef.name;
      existing.description = roleDef.description;
      existing.permissions = permissionIds;
      await existing.save();
      updated += 1;
    } else {
      unchanged += 1;
    }
  }

  return {
    totalDefined: PREDEFINED_ROLES.length,
    created,
    updated,
    unchanged,
  };
}
