/**
 * Custom hook for managing category form state, validation, and submission
 */

import { useState } from "react";

interface CategoryFormData {
  name: string;
}

interface UseCategoryFormProps {
  initialData?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => Promise<void>;
}

const DEFAULT_FORM_DATA: CategoryFormData = {
  name: "",
};

export function useCategoryForm({ initialData, onSubmit }: UseCategoryFormProps) {
  const [formData, setFormData] = useState<CategoryFormData>({
    ...DEFAULT_FORM_DATA,
    ...initialData,
  });

  const [errors, setErrors] = useState<Partial<CategoryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof CategoryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<CategoryFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Category name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    try {

       await onSubmit(formData);

     } catch (error: any) {
    if (error.fieldErrors?.name) {
       setErrors({ name: error.fieldErrors.name });
    }

    }finally {
    setIsSubmitting(false);
  }
};
  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    isDisabled: !formData.name.trim() || isSubmitting,
  };
}