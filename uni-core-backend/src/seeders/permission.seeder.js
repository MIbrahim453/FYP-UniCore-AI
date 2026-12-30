import { PERMISSIONS } from '../constants/permissions.js';
import Permission from '../models/permission.model.js';

export async function seedPermissions() {
  let created = 0;
  let updated = 0;
  let unchanged = 0;

  for (const permissionDef of PERMISSIONS) {
    const existing = await Permission.findOne({ code: permissionDef.code });

    if (!existing) {
      await Permission.create({
        code: permissionDef.code,
        name: permissionDef.name,
        module: permissionDef.module,
        description: permissionDef.description,
        isActive: true,
      });
      created += 1;
      continue;
    }

    const needsUpdate =
      existing.name !== permissionDef.name ||
      existing.module !== permissionDef.module ||
      existing.description !== permissionDef.description;

    if (needsUpdate) {
      existing.name = permissionDef.name;
      existing.module = permissionDef.module;
      existing.description = permissionDef.description;
      await existing.save();
      updated += 1;
    } else {
      unchanged += 1;
    }
  }

  return {
    totalDefined: PERMISSIONS.length,
    created,
    updated,
    unchanged,
  };
}
