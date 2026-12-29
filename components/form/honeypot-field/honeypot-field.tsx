import { Controller, FieldValues } from 'react-hook-form';

import { HoneypotFieldProps } from './honeypot-field.type';

import styles from './honeypot-field.module.scss';

/**
 * Spam trap: hidden from people, but filled in by bots. The API silently
 * discards any submission where this field has a value.
 */
export const HoneypotField = <TFields extends FieldValues>({
  name,
  label,
  control,
}: HoneypotFieldProps<TFields>) => (
  <div aria-hidden="true" className={styles.root}>
    <label>
      {label}
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <input {...field} type="text" tabIndex={-1} autoComplete="off" />
        )}
      />
    </label>
  </div>
);
