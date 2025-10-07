import React from 'react';
import {
  FormProvider,
  UseFormProps,
  useForm,
  UseFormReturn,
  FieldValues,
} from 'react-hook-form';
import { BaseForm } from './BaseForm';
import { Button } from '../Button';

export interface CreationFormProps<T extends FieldValues>
  extends UseFormProps<T> {
  children: (methods: UseFormReturn<T>) => React.ReactNode;
  onSubmit: (data: T) => Promise<void>;
  submitLabel: string;
  title?: string;
  onSuccess?: (data: T) => void;
  onError?: (error: unknown) => void;
}

export function CreateForm<T extends FieldValues>({
  children,
  onSubmit,
  submitLabel,
  onSuccess,
  onError,
  title,
  ...useFormProps
}: CreationFormProps<T>) {
  const methods = useForm<T>(useFormProps);
  const { formState } = methods;
  const loading = formState.isSubmitting;

  const handleInternalSubmit = async (data: T) => {
    try {
      await onSubmit(data);
      if (onSuccess) onSuccess(data);
    } catch (err) {
      if (onError) onError(err);
      console.log(err);
    }
  };

  return (
    <FormProvider {...methods}>
      <BaseForm title={title} loading={loading}>
        {children(methods)}
        <Button
          title={submitLabel}
          onPress={methods.handleSubmit(handleInternalSubmit)}
          disable={loading}
        />
      </BaseForm>
    </FormProvider>
  );
}
