import { IoClose } from "react-icons/io5";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ReactNode, useRef, useState } from "react";
import { CategorySlice } from "@/types/slice-type";
import { BiSolidCategory } from "react-icons/bi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import CInput from "@/components/ui/CInput";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CategoryFormData } from "@/types/form";
import {
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from "@/lib/tanstack/admin-category-tanstack";
import { Loader } from "@/components/other/Loader";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogHeader,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { isAnyImageOversized } from "@/utils/checkImageSize";
import { toast } from "sonner";

const CategoryCard = ({
  children,
  category,
  categories,
  className,
  forCreate = false,
}: {
  children: ReactNode;
  category?: CategorySlice;
  categories?: CategorySlice[];
  className?: string;
  forCreate?: boolean;
}) => {
  if (!category && !forCreate) {
    return null;
  }

  const [open, setOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    category?.image || null,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
    control,
    reset,
  } = useForm<CategoryFormData>({
    defaultValues: {},
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setValue("image", file);
      setPreviewUrl(URL.createObjectURL(file));
      trigger("image");
    } else {
      setPreviewUrl(null);
      setValue("image", null);
      trigger("image");
    }
  };

  const handleCancelImage = () => {
    setPreviewUrl(null);
    setValue("image", null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    trigger("image");
  };

  const { mutateAsync, isPending, isError, error } = forCreate
    ? useCreateCategory()
    : useUpdateCategory();

  const {
    mutateAsync: dmutateAsync,
    isPending: dIsPending,
    isError: dIsError,
    error: dError,
  } = useDeleteCategory();

  const onSubmit = async (data: CategoryFormData) => {
    if (data.image) {
      if (isAnyImageOversized([data.image] as File[])) {
        toast.error(
          "Each image must be 2MB or smaller. Please select smaller files.",
        );
        return;
      }
    }
    if (forCreate) {
      const success = await mutateAsync({ id: "", data });
      if (success) {
        reset();
        setPreviewUrl("");
        setOpen(false);
      }
    } else {
      if (!category || !category._id) {
        return;
      }
      const success = await mutateAsync({ id: category._id, data });
      if (success) {
        reset();
        setPreviewUrl("");
        setOpen(false);
      }
    }
  };

  const onDelete = async () => {
    if (!category || !category?._id) {
      return;
    }
    const success = await dmutateAsync(category?._id);

    if (success) {
      reset();
      setPreviewUrl("");
      setOpen(false);
    }
  };

  const handleDrawerOpenChange = (openValue: boolean) => {
    setOpen(openValue);
    if (!openValue) {
      reset();
      setPreviewUrl("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <>
      <Drawer open={open} onOpenChange={handleDrawerOpenChange}>
        <DrawerTrigger asChild className={className}>
          {children}
        </DrawerTrigger>
        <DrawerContent className="drawer flex flex-col items-center">
          <DrawerClose className="absolute top-2 right-2 z-50 cursor-pointer">
            <IoClose className="text-3xl text-zinc-500" />
          </DrawerClose>
          <DrawerHeader className="flex items-start gap-2 p-4">
            <div className="flex w-full items-center gap-2">
              {forCreate ? (
                <DrawerTitle>Create new category</DrawerTitle>
              ) : (
                <>
                  <Avatar className="rounded bg-transparent">
                    <AvatarImage
                      className="object-cover"
                      src={previewUrl || category?.image}
                    />
                    <AvatarFallback className="rounded bg-transparent">
                      <BiSolidCategory />
                    </AvatarFallback>
                  </Avatar>
                  <DrawerTitle className="line-clamp-1 font-medium break-all">
                    {category?.name || "Unnamed category"}
                  </DrawerTitle>
                </>
              )}
              <DrawerDescription></DrawerDescription>
            </div>
          </DrawerHeader>
          <div className="custom-scroll w-full flex-1 overflow-auto p-4 md:px-8">
            <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
                  <FieldGroup>
                    <div className="flex flex-col gap-4 p-2">
                      <Field>
                        <FieldLegend>
                          {forCreate ? "Create Category" : "Category Form"}
                        </FieldLegend>
                        <FieldDescription>
                          {forCreate
                            ? "Fill in the details below to create a new category. Make sure all required fields are completed before submitting."
                            : "Manage your category information below. Edit the details as needed. Changes will be saved after updating the form."}
                        </FieldDescription>
                      </Field>
                      <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-name">
                          Category Name
                        </FieldLabel>
                        <Input
                          id="category-name"
                          defaultValue=""
                          placeholder={category?.name || "Category name"}
                          {...register(
                            "name",
                            forCreate
                              ? { required: "name is required" }
                              : undefined,
                          )}
                          aria-invalid={errors.name ? "true" : "false"}
                          className="p-2"
                        />
                        {errors.name && (
                          <span className="text-xs text-red-500">
                            {(errors.name as any)?.message}
                          </span>
                        )}
                      </Field>
                      <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-image">Image</FieldLabel>
                        <FieldDescription>
                          {forCreate
                            ? "Upload an image for this category."
                            : "Main image for this category. Upload a new image to change it."}
                        </FieldDescription>
                        <div className="flex items-center gap-2">
                          {(previewUrl || category?.image) && (
                            <img
                              className="group smooth flex h-28 w-28 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-zinc-500/20 object-cover shadow-xs hover:border-blue-500/20 hover:bg-blue-500/10"
                              src={previewUrl || category?.image}
                              alt={category?.name}
                            />
                          )}
                          <CInput
                            accept="image/*"
                            label=""
                            id="category-image"
                            profile={true}
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                          />
                          {previewUrl && previewUrl !== category?.image && (
                            <Button
                              type="button"
                              className="smooth my-1 hover:bg-red-500/30"
                              onClick={handleCancelImage}
                              variant="secondary"
                            >
                              Cancel
                            </Button>
                          )}
                        </div>
                        {errors.image && (
                          <span className="text-xs text-red-500">
                            {(errors.image as any)?.message}
                          </span>
                        )}
                      </Field>
                    </div>
                  </FieldGroup>
                  <FieldGroup>
                    <div className="flex flex-col gap-4 p-2">
                      <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-parent">
                          Parent Category
                        </FieldLabel>
                        <FieldDescription>
                          {forCreate
                            ? "Optionally, select a parent to nest this category."
                            : "Optional. Choose a parent category to create a nested structure."}
                        </FieldDescription>
                        {!forCreate && category?.parentCategoryId?.name && (
                          <div className="mt-1 flex items-center gap-2 text-xs opacity-80">
                            <span>Current:</span>
                            <Avatar className="h-5 w-5 rounded">
                              <AvatarImage
                                className="object-cover"
                                src={category?.parentCategoryId?.image}
                              />
                              <AvatarFallback className="rounded bg-transparent">
                                <BiSolidCategory />
                              </AvatarFallback>
                            </Avatar>
                            <span>{category.parentCategoryId.name}</span>
                          </div>
                        )}
                        <Controller
                          control={control}
                          name="parentCategoryId"
                          render={({ field }) => (
                            <Select
                              value={field.value ?? "none"}
                              onValueChange={(value) =>
                                field.onChange(value === "none" ? null : value)
                              }
                            >
                              <SelectTrigger
                                id="category-parent"
                                className="w-full p-2"
                              >
                                <SelectValue
                                  placeholder={
                                    !forCreate &&
                                      category?.parentCategoryId?._id
                                      ? `Current: ${category?.parentCategoryId.name}`
                                      : "None"
                                  }
                                />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="none">None</SelectItem>
                                {categories
                                  ?.filter((c) =>
                                    forCreate ? true : c._id !== category?._id,
                                  )
                                  .map((c) => (
                                    <SelectItem
                                      key={String(c._id)}
                                      value={String(c._id)}
                                    >
                                      {c.name}
                                    </SelectItem>
                                  ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                      </Field>
                      <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-active">
                          Active
                        </FieldLabel>
                        <FieldDescription>
                          {forCreate
                            ? "Set whether this category should be active when created."
                            : "Toggle to enable or disable this category for the"}
                        </FieldDescription>
                        <div className="flex items-center gap-2">
                          <Controller
                            control={control}
                            name="isActive"
                            render={({
                              field: { value, onChange, ...fieldProps },
                            }) => (
                              <Checkbox
                                id="category-active"
                                checked={
                                  typeof value === "boolean"
                                    ? value
                                    : forCreate
                                      ? true
                                      : !!category?.isActive
                                }
                                className="cursor-pointer"
                                onCheckedChange={(checked) => {
                                  onChange(!!checked);
                                }}
                                {...fieldProps}
                              />
                            )}
                          />
                          <span className="text-sm">Enable category</span>
                        </div>
                      </Field>
                      <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-sortorder">
                          Ascending order
                        </FieldLabel>
                        <FieldDescription>
                          {forCreate
                            ? "Optionally specify an order number for display."
                            : "Optional. Number for custom ordering."}
                        </FieldDescription>
                        <Input
                          id="category-sortorder"
                          type="number"
                          placeholder={
                            forCreate
                              ? "Order (e.g. 1)"
                              : category?.sortOrder !== undefined &&
                                category?.sortOrder !== null
                                ? String(category?.sortOrder)
                                : "Order (e.g. 1)"
                          }
                          defaultValue={forCreate ? "" : undefined}
                          {...register("sortOrder", { valueAsNumber: true })}
                          min={0}
                          className="p-2"
                        />
                      </Field>
                      {/* <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-discount">
                          Discount (%)
                        </FieldLabel>
                        <FieldDescription>
                          {forCreate
                            ? "Discount percentage for this category, 0-100 (optional)."
                            : "Optional. Percentage discount for this category (0-100)."}
                        </FieldDescription>
                        <Input
                          id="category-discount"
                          type="number"
                          placeholder={
                            forCreate
                              ? "0"
                              : typeof category?.discount === "number"
                                ? String(category?.discount)
                                : "0"
                          }
                          defaultValue={forCreate ? "" : undefined}
                          {...register("discount", {
                            min: 0,
                            max: 100,
                            valueAsNumber: true,
                          })}
                          min={0}
                          max={100}
                          className="p-2"
                        />
                        {errors.discount && (
                          <span className="text-xs text-red-500">
                            {errors.discount.message}
                          </span>
                        )}
                      </Field> */}
                    </div>
                  </FieldGroup>
                  <FieldGroup>
                    <div className="flex flex-col gap-4 p-2">
                      <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-seo-title">
                          SEO Title
                        </FieldLabel>
                        <FieldDescription>
                          {forCreate
                            ? "A title for search engines. (optional)"
                            : "Title for search engines (used in meta title)."}
                        </FieldDescription>
                        <Input
                          id="category-seo-title"
                          placeholder={
                            forCreate
                              ? "Meta title for SEO..."
                              : category?.seo?.title &&
                                category.seo.title.trim() !== ""
                                ? category.seo.title
                                : "Meta title for SEO..."
                          }
                          defaultValue={forCreate ? "" : undefined}
                          {...register("seoTitle")}
                          className="p-2"
                        />
                      </Field>
                      <Field className="flex flex-col gap-2 p-2">
                        <FieldLabel htmlFor="category-seo-description">
                          SEO Description
                        </FieldLabel>
                        <FieldDescription>
                          {forCreate
                            ? "Add a meta description for SEO (optional)."
                            : "Meta description for search engine optimization."}
                        </FieldDescription>
                        <Textarea
                          id="category-seo-description"
                          placeholder={
                            forCreate
                              ? "Meta description for SEO..."
                              : category?.seo?.description &&
                                category.seo.description.trim() !== ""
                                ? category.seo.description
                                : "Meta description for SEO..."
                          }
                          defaultValue={forCreate ? "" : undefined}
                          {...register("seoDescription")}
                          className="resize-none p-2"
                        />
                      </Field>
                    </div>
                  </FieldGroup>
                </div>
                {isError && (
                  <FieldDescription className="text-red-600">
                    {error?.message || "something went wrong"}
                  </FieldDescription>
                )}
                <Field
                  orientation="horizontal"
                  className="flex items-center justify-between"
                >
                  {!forCreate && (
                    <AlertDialog>
                      <AlertDialogTrigger
                        asChild
                        className="w-full"
                        disabled={dIsPending}
                      >
                        <span>
                          <Button
                            disabled={dIsPending}
                            type="button"
                            variant="destructive"
                          >
                            {dIsPending && <Loader />} Delete
                          </Button>
                        </span>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Category</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this category? This
                            action cannot be undone and will remove all
                            associated data.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel disabled={dIsPending}>
                            Cancel
                          </AlertDialogCancel>
                          <AlertDialogAction asChild>
                            <Button
                              type="button"
                              onClick={onDelete}
                              disabled={dIsPending}
                            >
                              {dIsPending && <Loader />}Delete
                            </Button>
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                  <div className="flex w-full items-center justify-end gap-2">
                    <Button
                      onClick={() => handleDrawerOpenChange(false)}
                      variant="outline"
                      type="button"
                      className="ml-2"
                    >
                      Cancel
                    </Button>

                    <Button disabled={isPending} type="submit">
                      {isPending && <Loader />}
                      {forCreate ? "Create Category" : "Update Category"}
                    </Button>
                  </div>
                </Field>
              </FieldGroup>
            </form>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default CategoryCard;
