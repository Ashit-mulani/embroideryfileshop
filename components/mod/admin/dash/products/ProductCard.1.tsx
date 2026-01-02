"use client";
import { IoClose } from "react-icons/io5";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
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
import { ReactNode, useState } from "react";
import { ProductSlice } from "@/types/slice-type";
import { ProductFormData } from "@/types/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectItem,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  RefreshCw,
  SquareChartGantt,
  TextCursorInput,
  Trash2,
} from "lucide-react";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAppDispatch, useAppSelector } from "@/lib/providers/redux-provider";
import { BiImageAdd } from "react-icons/bi";
import { TextEditor } from "./TextEditor";
import {
  useCreateProduct,
  useDeleteProductImage,
  useUpdateProduct,
  useUpdateProductImages,
} from "@/lib/tanstack/admin-product-tanstack";

export const ProductCard = ({
  children,
  product,
  className,
  forCreate = false,
}: {
  children: ReactNode;
  product?: ProductSlice;
  className?: string;
  forCreate?: boolean;
}) => {
  if (!product && !forCreate) {
    return null;
  }

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
    getValues,
    control,
    reset,
  } = useForm<ProductFormData>({
    defaultValues: {},
  });

  const dispatch = useAppDispatch();

  const { categories } = useAppSelector((state) => state.adminCategory);

  const [open, setOpen] = useState(false);

  const [newImagesUrls, setNewImagesUrl] = useState<string[]>([]);

  const {
    mutateAsync: dpiMutateAsync,
    isPending: dpiIsPending,
    isError: dpiIsError,
    error: dpiError,
  } = useDeleteProductImage();

  const {
    mutateAsync: upiMutateAsync,
    isPending: upiIsPending,
    isError: upiIsError,
    error: upiError,
  } = useUpdateProductImages();

  const { mutateAsync, isPending, isError, error } = forCreate
    ? useCreateProduct()
    : useUpdateProduct();

  const onSubmit = async (data: ProductFormData) => {
    console.log(data);
  };

  const handleDrawerOpenChange = (openValue: boolean) => {
    setOpen(openValue);
    reset();
    setNewImagesUrl([]);
  };

  return (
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
              <DrawerTitle>Create new Product</DrawerTitle>
            ) : (
              <>
                <Avatar className="rounded bg-transparent">
                  <AvatarImage
                    className="object-cover"
                    src={
                      product?.images && product.images.length > 0
                        ? product.images[0]
                        : undefined
                    }
                  />
                  <AvatarFallback className="rounded bg-transparent">
                    <SquareChartGantt />
                  </AvatarFallback>
                </Avatar>
                <DrawerTitle className="line-clamp-1 font-medium break-all">
                  {product?.title || "Unnamed product"}
                </DrawerTitle>
              </>
            )}
            <DrawerDescription></DrawerDescription>
          </div>
        </DrawerHeader>
        <div className="custom-scroll w-full flex-1 overflow-auto p-4 md:px-8">
          <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <div className="grid grid-cols-1 items-start gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-x-10">
                <FieldGroup>
                  <Field>
                    <FieldLegend>
                      {forCreate ? "Create Product" : "Product Form"}
                    </FieldLegend>
                    <FieldDescription>
                      {forCreate
                        ? "Fill in the details below to create a new product. Make sure all required fields are completed before submitting."
                        : "Manage your product information below. Edit the details as needed. Changes will be saved after updating the form."}
                    </FieldDescription>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-title">
                      Product Title
                    </FieldLabel>
                    <Textarea
                      id="product-title"
                      defaultValue=""
                      placeholder={product?.title || "Product title"}
                      style={{ resize: "none" }}
                      {...register("title", {
                        required: "Title is required",
                        minLength: {
                          value: 2,
                          message: "Title must be at least 2 characters",
                        },
                        maxLength: {
                          value: 250,
                          message: "Title must be less than 250 characters",
                        },
                      })}
                    />
                    {errors.title && (
                      <span className="text-xs text-red-500">
                        {errors.title.message}
                      </span>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-description">
                      Product description
                    </FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Provide information about the product. This helps your customers understand more about what you offer."
                        : "Edit the  description of this product as needed."}
                    </FieldDescription>
                    <Textarea
                      id="product-description"
                      defaultValue=""
                      placeholder={
                        product?.description || "Product description"
                      }
                      {...register("description", {
                        required: "Description is required",
                        minLength: {
                          value: 5,
                          message: "Description must be at least 5 characters",
                        },
                        maxLength: {
                          value: 1000,
                          message:
                            "Description must be less than 1000 characters",
                        },
                      })}
                    />
                    {errors.description && (
                      <span className="text-xs text-red-500">
                        {errors.description.message}
                      </span>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-image">Images</FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Upload one or more images for this product."
                        : "Product images. Upload new images to replace or add to existing ones."}
                    </FieldDescription>
                    {forCreate ? (
                      <Controller
                        name="images"
                        control={control}
                        rules={{
                          validate: (files) =>
                            files && files.length > 0
                              ? true
                              : "At least one image is required",
                        }}
                        render={({ field }) => (
                          <>
                            <label
                              htmlFor="product-images"
                              className="group flex cursor-pointer flex-wrap gap-2"
                            >
                              {newImagesUrls.length > 0 ? (
                                newImagesUrls.map((url, idx) => (
                                  <img
                                    key={url + idx}
                                    src={url}
                                    className="h-26 border"
                                  />
                                ))
                              ) : (
                                <div className="flex h-26 w-26 items-center justify-center rounded-md border">
                                  <BiImageAdd size={30} />
                                </div>
                              )}
                            </label>
                            <Input
                              id="product-images"
                              type="file"
                              multiple
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const files = e.target.files
                                  ? Array.from(e.target.files)
                                  : [];

                                field.onChange(files);
                                setNewImagesUrl(
                                  files.map((f) => URL.createObjectURL(f)),
                                );
                              }}
                            />
                          </>
                        )}
                      />
                    ) : (
                      <Sheet>
                        <SheetTrigger>
                          <div className="group flex cursor-pointer flex-wrap gap-2">
                            {product?.images?.map((i) => (
                              <img
                                className="h-26 border group-hover:border-blue-600"
                                key={i}
                                src={i}
                              />
                            ))}
                          </div>
                        </SheetTrigger>
                        <SheetContent>
                          <SheetHeader className="mt-2">
                            <SheetTitle>Manage The Product Images</SheetTitle>
                            <SheetDescription>
                              Product images. Upload new images to replace or
                              add to existing ones
                            </SheetDescription>
                          </SheetHeader>
                          <div className="group flex cursor-pointer flex-wrap gap-2 px-4">
                            {product?.images?.map((i, idx) => (
                              <div
                                key={i || idx}
                                className="flex flex-col gap-1"
                              >
                                <img className="h-26 border" key={i} src={i} />
                                <div className="flex items-center justify-between">
                                  <Button
                                    disabled={dpiIsPending && upiIsPending}
                                    className="text-blue-500"
                                    variant="secondary"
                                    size="icon-xs"
                                    type="button"
                                    onClick={async () => {
                                      const input =
                                        document.createElement("input");
                                      input.type = "file";
                                      input.accept = "image/*";
                                      input.onchange = async (event: Event) => {
                                        const target =
                                          event.target as HTMLInputElement;
                                        if (
                                          target.files &&
                                          target.files[0] &&
                                          product &&
                                          product._id
                                        ) {
                                          await upiMutateAsync({
                                            id: product._id,
                                            images: [target.files[0]],
                                            indexes: [idx],
                                          });
                                        }
                                      };
                                      input.click();
                                    }}
                                  >
                                    {upiIsPending ? <Loader /> : <RefreshCw />}
                                  </Button>
                                  <Button
                                    disabled={dpiIsPending && upiIsPending}
                                    type="button"
                                    className="text-red-500"
                                    variant="secondary"
                                    size="icon-xs"
                                    onClick={async () => {
                                      if (product && product._id) {
                                        await dpiMutateAsync({
                                          id: product?._id,
                                          indexes: [idx],
                                        });
                                      }
                                    }}
                                  >
                                    {dpiIsPending ? <Loader /> : <Trash2 />}
                                  </Button>
                                </div>
                              </div>
                            ))}
                            <label
                              htmlFor="addnew-product-images"
                              className="flex h-26 w-26 items-center justify-center rounded-md border"
                            >
                              {upiIsPending ? (
                                <Loader />
                              ) : (
                                <BiImageAdd size={30} />
                              )}
                            </label>
                            <Input
                              disabled={dpiIsPending && upiIsPending}
                              id="addnew-product-images"
                              type="file"
                              multiple
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                if (
                                  e.target.files &&
                                  e.target.files.length > 0 &&
                                  product &&
                                  product._id
                                ) {
                                  await upiMutateAsync({
                                    id: product._id,
                                    images: Array.from(e.target.files),
                                  });
                                }
                              }}
                            />
                          </div>
                          {dpiIsError && (
                            <span className="text-xs text-red-500">
                              {dpiError.message}
                            </span>
                          )}
                          {upiIsError && (
                            <span className="text-xs text-red-500">
                              {upiError.message}
                            </span>
                          )}
                        </SheetContent>
                      </Sheet>
                    )}
                    {errors.images && forCreate && (
                      <span className="text-xs text-red-500">
                        {errors.images.message}
                      </span>
                    )}
                  </Field>
                </FieldGroup>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="category">Category</FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Select a category for this product."
                        : "Change the category of this product if necessary."}
                    </FieldDescription>
                    {!forCreate && product?.categoryId?._id && (
                      <div className="mt-1 flex items-center gap-2 text-xs opacity-80">
                        <span>Current:</span>
                        <Avatar className="h-5 w-5 rounded">
                          <AvatarImage
                            className="object-cover"
                            src={product?.categoryId?.image}
                          />
                          <AvatarFallback className="rounded bg-transparent">
                            <SquareChartGantt />
                          </AvatarFallback>
                        </Avatar>
                        <span>{product.categoryId?.name}</span>
                      </div>
                    )}
                    <Controller
                      control={control}
                      name="categoryId"
                      rules={{
                        required: "Category is required",
                        validate: (value) =>
                          (value && value !== "none") || "Category is required",
                      }}
                      render={({ field }) => (
                        <Select
                          value={field.value ?? "none"}
                          onValueChange={(value) =>
                            field.onChange(value === "none" ? null : value)
                          }
                        >
                          <SelectTrigger id="category" className="w-full">
                            <SelectValue
                              placeholder={
                                !forCreate && product?.categoryId?._id
                                  ? `Current: ${product?.categoryId?.name}`
                                  : "None"
                              }
                            />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">None</SelectItem>
                            {categories.map((c) => (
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
                    {errors.categoryId && (
                      <span className="text-xs text-red-500">
                        {errors.categoryId.message?.toString?.() ||
                          "Category is required"}
                      </span>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-active">Active</FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Set whether this product should be active when created."
                        : "Toggle to enable or disable this product for the"}
                    </FieldDescription>
                    <div className="flex items-center gap-2">
                      <Controller
                        control={control}
                        name="isActive"
                        defaultValue={product?.isActive ?? true}
                        render={({
                          field: { value, onChange, ...fieldProps },
                        }) => (
                          <Checkbox
                            id="category-active"
                            checked={
                              typeof value === "boolean"
                                ? value
                                : !!product?.isActive
                            }
                            className="cursor-pointer"
                            onCheckedChange={(checked) => {
                              onChange(!!checked);
                            }}
                            {...fieldProps}
                          />
                        )}
                      />
                      <span className="text-sm">Enable product</span>
                    </div>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-price">Price</FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Enter the product price. This is the main selling price for your new product."
                        : "Edit the price of this product as needed. This is the main price customers will see."}
                    </FieldDescription>
                    <Input
                      id="product-price"
                      type="number"
                      placeholder={
                        forCreate
                          ? "0"
                          : typeof product?.price === "number"
                            ? String(product?.price)
                            : "0"
                      }
                      defaultValue={forCreate ? "" : undefined}
                      {...register("price", {
                        required: "Price is required",
                        valueAsNumber: true,
                        min: {
                          value: 0,
                          message: "Price cannot be negative",
                        },
                        validate: (v) =>
                          (typeof v === "number" && !Number.isNaN(v)) ||
                          "Price is required",
                      })}
                      min={0}
                    />
                    {errors.price && (
                      <span className="text-xs text-red-500">
                        {errors.price.message}
                      </span>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-discount">
                      Discount (%)
                    </FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Discount percentage for this product, 0-100 (optional)."
                        : "Optional. Percentage discount for this product (0-100)."}
                    </FieldDescription>
                    <Input
                      id="product-discount"
                      type="number"
                      placeholder={
                        forCreate
                          ? "0"
                          : typeof product?.discount === "number"
                            ? String(product?.discount)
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
                    />
                    {errors.discount && (
                      <span className="text-xs text-red-500">
                        {errors.discount.message}
                      </span>
                    )}
                  </Field>
                </FieldGroup>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="product-file">Product File</FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Upload the file the customer will receive for this product. This is required."
                        : "Upload a new file to replace the existing product file."}
                    </FieldDescription>
                    <Input
                      id="product-file"
                      type="file"
                      {...register("file", {
                        required: "Product file is required",
                        validate: (file) =>
                          (file &&
                            (file instanceof FileList
                              ? file.length > 0
                              : !!file)) ||
                          "Product file is required",
                      })}
                    />
                    {errors.file && (
                      <span className="text-xs text-red-500">
                        {errors.file.message}
                      </span>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-keywords">
                      SEO Keywords
                    </FieldLabel>
                    <FieldDescription>
                      Here you can add keywords (comma separated) for this
                      product to improve its search engine optimization and help
                      customers find it more easily.
                    </FieldDescription>
                    <Input
                      id="product-keywords"
                      type="text"
                      placeholder="e.g. download, pdf, resource, ebook"
                      {...register("keywords", {
                        validate: (val) =>
                          !val || typeof val === "string" || Array.isArray(val)
                            ? true
                            : "Invalid keywords format",
                      })}
                    />
                    <span className="text-xs text-zinc-500">
                      Example: digital, art, modern, vintage
                    </span>
                    {errors.keywords && (
                      <span className="text-xs text-red-500">
                        {errors.keywords.message}
                      </span>
                    )}
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-detail-description">
                      Detailed Description
                    </FieldLabel>
                    <FieldDescription>
                      Enter a comprehensive description for this product. This
                      will be displayed on the product details page to provide
                      customers with in-depth information.
                    </FieldDescription>
                    <Drawer>
                      <DrawerTrigger asChild>
                        <Button
                          type="button"
                          variant="secondary"
                          className="dark:text-blue-400"
                        >
                          <TextCursorInput />
                          {forCreate ? "Add" : "Edit"}
                        </Button>
                      </DrawerTrigger>
                      <DrawerContent className="drawer">
                        <DrawerClose className="absolute top-2 right-2 z-50 cursor-pointer">
                          <IoClose className="text-3xl text-zinc-500" />
                        </DrawerClose>
                        <DrawerHeader className="w-full items-start justify-start">
                          <DrawerTitle className="text-start">
                            {forCreate
                              ? "Add Detailed Description"
                              : "Edit Detailed Description"}
                          </DrawerTitle>
                          <DrawerDescription className="text-start">
                            Please use the rich text editor below to provide a
                            detailed description for your product. This
                            information will help inform and encourage customers
                            on your product details page.
                          </DrawerDescription>
                        </DrawerHeader>
                        <div className="flex w-full items-center justify-center">
                          <Controller
                            name="productDetails"
                            control={control}
                            rules={{
                              required: "Detailed description is required",
                              minLength: {
                                value: 10,
                                message:
                                  "Detailed description must be at least 10 characters",
                              },
                            }}
                            render={({ field }) => (
                              <TextEditor
                                value={
                                  forCreate
                                    ? (field.value ?? "")
                                    : (product?.productDetails ??
                                      field.value ??
                                      "")
                                }
                                onChange={field.onChange}
                              />
                            )}
                          />
                        </div>
                        {errors.productDetails && (
                          <span className="ml-4 text-xs text-red-500">
                            {errors.productDetails.message}
                          </span>
                        )}
                        <DrawerFooter>
                          <div className="flex w-full items-center justify-end gap-2">
                            <DrawerClose asChild>
                              <Button type="button" variant="outline">
                                Close
                              </Button>
                            </DrawerClose>
                            <Button type="button">Save</Button>
                          </div>
                        </DrawerFooter>
                      </DrawerContent>
                    </Drawer>
                  </Field>
                </FieldGroup>
              </div>
              {/* {isError && (
              <FieldDescription className="text-red-600">
                {error?.message || "something went wrong"}
              </FieldDescription>
            )} */}
              <Field
                orientation="horizontal"
                className="flex items-center justify-between"
              >
                {!forCreate && (
                  <AlertDialog>
                    <AlertDialogTrigger asChild className="w-full">
                      <span>
                        <Button type="button" variant="destructive">
                          Delete
                        </Button>
                      </span>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete product</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this product? This
                          action cannot be undone and will remove all associated
                          data.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction asChild>
                          <Button type="button">Delete</Button>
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

                  <Button type="submit">
                    {forCreate ? "Create Product" : "Update Product"}
                  </Button>
                </div>
              </Field>
            </FieldGroup>
          </form>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
