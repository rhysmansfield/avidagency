import { Control, FieldValues, Path } from 'react-hook-form';

export type HoneypotFieldProps<TFields extends FieldValues> = {
  name: Path<TFields>;
  label: string;
  control: Control<TFields>;
};
