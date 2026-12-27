import { cn } from '../../utils/cn';
import { buttonVariants } from './buttonVariants';

export default function Button({ variant, size, className, type = 'button', ...props }) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
