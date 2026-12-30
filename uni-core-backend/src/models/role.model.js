import mongoose from 'mongoose';
import { ROLE_SCOPES, ROLE_TYPES } from '../constants/roles.js';
import Permission from './permission.model.js';

const ROLE_CODE_REGEX = /^[A-Z][A-Z0-9_]*$/;
const SYSTEM_ROLE_IMMUTABLE_FIELDS = [
  'code',
  'type',
  'scopeType',
  'isSystem',
  'isTemplate',
  'departmentId',
];

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Role name is required'],
      trim: true,
      minlength: [2, 'Role name must be at least 2 characters'],
      maxlength: [100, 'Role name cannot exceed 100 characters'],
    },
    code: {
      type: String,
      required: [true, 'Role code is required'],
      trim: true,
      uppercase: true,
      match: [
        ROLE_CODE_REGEX,
        'Role code must use uppercase letters, numbers, and underscores only',
      ],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Role description cannot exceed 500 characters'],
      default: '',
    },
    type: {
      type: String,
      required: [true, 'Role type is required'],
      enum: {
        values: Object.values(ROLE_TYPES),
        message: 'Invalid role type: {VALUE}',
      },
    },
    scopeType: {
      type: String,
      required: [true, 'Role scopeType is required'],
      enum: {
        values: Object.values(ROLE_SCOPES),
        message: 'Invalid role scopeType: {VALUE}',
      },
    },
    permissions: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Permission',
        },
      ],
      default: [],
      validate: [
        {
          validator(ids) {
            if (!Array.isArray(ids)) return false;
            const uniqueIds = new Set(ids.map((id) => String(id)));
            return uniqueIds.size === ids.length;
          },
          message: 'Role permissions must not contain duplicate references',
        },
        {
          async validator(ids) {
            if (!Array.isArray(ids) || ids.length === 0) return true;
            const count = await Permission.countDocuments({ _id: { $in: ids } });
            return count === ids.length;
          },
          message: 'One or more referenced permissions do not exist',
        },
      ],
    },
    isSystem: {
      type: Boolean,
      default: false,
    },
    isTemplate: {
      type: Boolean,
      default: false,
    },
    // Null for global system roles and reusable department templates;
    // populated for future Chairperson-created custom department roles.
    departmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Guarantees unique codes among global roles (departmentId: null) while allowing
// different departments to define custom roles without colliding across departments.
roleSchema.index({ code: 1, departmentId: 1 }, { unique: true });
roleSchema.index({ type: 1, isTemplate: 1, isActive: 1 });
roleSchema.index({ departmentId: 1, isActive: 1 });

roleSchema.pre('validate', function validateRoleInvariants() {
  if (this.isSystem && this.isTemplate) {
    this.invalidate('isTemplate', 'A system role cannot also be a department template');
  }

  if (this.isSystem) {
    if (this.type !== ROLE_TYPES.SYSTEM) {
      this.invalidate('type', 'System roles must have type SYSTEM');
    }
    if (this.departmentId !== null && this.departmentId !== undefined) {
      this.invalidate('departmentId', 'System roles cannot belong to a specific department');
    }
  } else if (this.isTemplate) {
    if (this.type !== ROLE_TYPES.DEPARTMENT) {
      this.invalidate('type', 'Department templates must have type DEPARTMENT');
    }
    if (this.scopeType !== ROLE_SCOPES.DEPARTMENT) {
      this.invalidate('scopeType', 'Department templates must have scopeType DEPARTMENT');
    }
    if (this.departmentId !== null && this.departmentId !== undefined) {
      this.invalidate(
        'departmentId',
        'Predefined department templates must be reusable and not bound to a department'
      );
    }
  } else {
    if (this.type !== ROLE_TYPES.DEPARTMENT) {
      this.invalidate('type', 'Custom roles must have type DEPARTMENT');
    }
    if (this.scopeType !== ROLE_SCOPES.DEPARTMENT) {
      this.invalidate('scopeType', 'Custom department roles must have scopeType DEPARTMENT');
    }
    if (!this.departmentId) {
      this.invalidate('departmentId', 'Custom department roles must specify a departmentId');
    }
  }
});

roleSchema.pre('save', async function protectSystemRoleIdentityOnSave() {
  if (this.isNew) return;

  const existing = await this.constructor
    .findById(this._id)
    .select('code type scopeType isSystem isTemplate departmentId isActive')
    .lean();

  if (!existing || !existing.isSystem) return;

  for (const field of SYSTEM_ROLE_IMMUTABLE_FIELDS) {
    const prevValue = existing[field] === null ? null : String(existing[field]);
    const nextValue =
      this[field] === null || this[field] === undefined ? null : String(this[field]);
    if (prevValue !== nextValue) {
      throw new Error(`Cannot modify protected core identity field "${field}" on a system role`);
    }
  }

  if (this.isActive === false) {
    throw new Error('System roles cannot be deactivated');
  }
});

roleSchema.pre(
  ['updateOne', 'updateMany', 'findOneAndUpdate'],
  async function protectSystemRoleUpdate() {
    const update = this.getUpdate() || {};
    const setFields = { ...update, ...(update.$set || {}) };
    const unsetFields = update.$unset || {};

    const touchesProtectedField = SYSTEM_ROLE_IMMUTABLE_FIELDS.some(
      (field) => Object.hasOwn(setFields, field) || Object.hasOwn(unsetFields, field)
    );
    const deactivatesRole = setFields.isActive === false;

    if (!touchesProtectedField && !deactivatesRole) return;

    const existingSystemRole = await this.model
      .findOne({ ...this.getFilter(), isSystem: true })
      .select('_id')
      .lean();

    if (existingSystemRole) {
      throw new Error('Core identity fields of system roles cannot be modified or deactivated');
    }
  }
);

roleSchema.pre(
  'deleteOne',
  { document: true, query: false },
  function protectSystemRoleDocDelete() {
    if (this.isSystem) {
      throw new Error('System roles cannot be deleted');
    }
  }
);

roleSchema.pre(
  ['deleteOne', 'deleteMany', 'findOneAndDelete'],
  { document: false, query: true },
  async function protectSystemRoleQueryDelete() {
    const existingSystemRole = await this.model
      .findOne({ ...this.getFilter(), isSystem: true })
      .select('_id')
      .lean();

    if (existingSystemRole) {
      throw new Error('System roles cannot be deleted');
    }
  }
);

const Role = mongoose.model('Role', roleSchema);

export default Role;
