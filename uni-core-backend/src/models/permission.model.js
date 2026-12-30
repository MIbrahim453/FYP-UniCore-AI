import mongoose from 'mongoose';
import { PERMISSION_MODULES } from '../constants/permissions.js';

const PERMISSION_CODE_REGEX = /^[a-z][a-zA-Z0-9]*\.[a-z][a-zA-Z0-9]*$/;

const permissionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Permission name is required'],
      trim: true,
      minlength: [2, 'Permission name must be at least 2 characters'],
      maxlength: [100, 'Permission name cannot exceed 100 characters'],
    },
    code: {
      type: String,
      required: [true, 'Permission code is required'],
      unique: true,
      trim: true,
      match: [PERMISSION_CODE_REGEX, 'Permission code must follow the "resource.action" format'],
    },
    module: {
      type: String,
      required: [true, 'Permission module is required'],
      trim: true,
      enum: {
        values: Object.values(PERMISSION_MODULES),
        message: 'Invalid permission module: {VALUE}',
      },
    },
    description: {
      type: String,
      trim: true,
      maxlength: [300, 'Permission description cannot exceed 300 characters'],
      default: '',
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

permissionSchema.index({ module: 1, isActive: 1 });

const Permission = mongoose.model('Permission', permissionSchema);

export default Permission;
