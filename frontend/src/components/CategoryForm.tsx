/**
 * Form component for creating a new category
 */

import React from "react";
import { Category, CategoryFormData } from "../types";
import { TextField, Button } from "../vibes";
import { useCategoryForm } from "../hooks/useCategoryForm";

interface CategoryFormProps {
  initialData?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
  categories?: Category[];
}

export function CategoryForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Category",
  categories = [],
}: CategoryFormProps) {
  const { formData, errors, isSubmitting, handleChange, handleSubmit, isDisabled } =
    useCategoryForm({
      initialData,
      onSubmit,
    });

  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    padding: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  const categoryListStyle: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.5rem",
    marginTop: "1rem",
  };

  const categoryBadgeStyle: React.CSSProperties = {
    padding: "0.25rem 0.75rem",
    borderRadius: "999px",
    backgroundColor: "#f1f5f9",
    fontSize: "0.875rem",
    color: "#475569",
  };

  return (
    <div>
      <form onSubmit={handleSubmit} style={formStyle}>
        <TextField
          label="Category Name"
          type="text"
          placeholder="Enter category name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          error={errors.name}
          fullWidth
          required
        />

        <div style={buttonGroupStyle}>
          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting || isDisabled}
            fullWidth
          >
            {isSubmitting ? "Submitting..." : submitLabel}
          </Button>
          {onCancel && (
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

       {categories.length > 0 && (
        <div>
          <p style={{ marginTop: "1.5rem", marginBottom: "0.5rem", fontWeight: 600 }}>
            Existing Categories
          </p>
          <div style={categoryListStyle}>
            {categories.map((category) => (
              <span key={category.id} style={categoryBadgeStyle}>
                {category.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}