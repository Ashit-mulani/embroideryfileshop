"use client";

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
import { SquareChartGantt } from "lucide-react";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { BiImageAdd } from "react-icons/bi";

const ProductCard = ({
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

  const { categories } = useAppSelector((state) => state.adminCategory);

  const [open, setOpen] = useState(false);

  const handleDrawerOpenChange = (openValue: boolean) => {
    setOpen(openValue);
  };

  const onSubmit = async (data: ProductFormData) => {};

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
                    <FieldLabel htmlFor="product-name">
                      Product Title
                    </FieldLabel>
                    <Textarea
                      id="product-title"
                      defaultValue=""
                      placeholder={product?.title || "product title"}
                      {...register("title")}
                      style={{ resize: "none" }}
                    />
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
                        product?.description || "product description"
                      }
                      {...register("description")}
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="product-image">Images</FieldLabel>
                    <FieldDescription>
                      {forCreate
                        ? "Upload one or more images for this product."
                        : "Product images. Upload new images to replace or add to existing ones."}
                    </FieldDescription>
                    <Sheet>
                      <SheetTrigger>
                        {forCreate ? (
                          <div className="group smooth flex h-28 w-28 cursor-pointer items-center justify-center overflow-hidden rounded-md border border-zinc-500/20 shadow-xs hover:border-blue-500/20 hover:bg-blue-500/10">
                            <BiImageAdd
                              size={30}
                              className="smooth text-zinc-500 group-hover:scale-105 group-hover:text-blue-500"
                            />
                          </div>
                        ) : (
                          <div className="group flex cursor-pointer flex-wrap gap-2">
                            {product?.images?.map((i) => (
                              <img
                                className="h-20 border group-hover:border-blue-600"
                                key={i}
                                src={i}
                              />
                            ))}
                          </div>
                        )}
                      </SheetTrigger>
                      <SheetContent>
                        <SheetHeader className="mt-2">
                          <SheetTitle>Manage The Product Images</SheetTitle>
                          <SheetDescription>
                            {forCreate
                              ? "Upload one or more images for this product."
                              : "Product images. Upload new images to replace or add to existing ones."}
                          </SheetDescription>
                          <div className="group flex cursor-pointer flex-wrap gap-2">
                            {product?.images?.map((i) => (
                              <img
                                className="h-20 border group-hover:border-blue-600"
                                key={i}
                                src={i}
                              />
                            ))}
                          </div>
                          <SheetFooter>
                            <div className="flex w-full items-center justify-end gap-2">
                              <SheetClose asChild>
                                <Button variant="outline">Close</Button>
                              </SheetClose>
                              <Button>Save</Button>
                            </div>
                          </SheetFooter>
                        </SheetHeader>
                      </SheetContent>
                    </Sheet>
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

export default ProductCard;
