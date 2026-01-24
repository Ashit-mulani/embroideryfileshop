"use client";

import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAppSelector } from "@/lib/providers/redux-provider";
import { Image, Trash, Trash2, UserRoundPen, X } from "lucide-react";
import CInput from "@/components/ui/CInput";
import { useUpdateProfile } from "@/lib/tanstack/user-profile-tanstack";
import { Loader } from "@/components/other/Loader";
import LogoutBtn from "@/components/mod/shared/LogoutBtn";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const ProfileData = () => {
  const { user } = useAppSelector((state) => state.user);

  const [editName, setEditName] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null | "1">(null);
  const [preview, setPreview] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)

  const [localProfilePhoto, setLocalProfilePhoto] = useState<string>("");

  const { mutateAsync, isPending, isError, error } = useUpdateProfile();

  useEffect(() => {
    if (isDialogOpen && preview) {
      setLocalProfilePhoto(preview);
    } else {
      setLocalProfilePhoto(user?.profilePhoto || "");
    }
  }, [user?.profilePhoto, isDialogOpen, preview]);

  const resetDialogState = () => {
    setEditName(user?.name || "");
    setSelectedImage(null);
    setPreview(user?.profilePhoto || "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    setIsImageModalOpen(false)
    if (!isDialogOpen) {
      setPreview(user?.profilePhoto || "");
    }
  }, [isDialogOpen, user?.profilePhoto]);

  if (!user) {
    return null;
  }

  const isDirty =
    (editName && user?.name !== editName) ||
    (!!selectedImage && selectedImage !== null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedImage(file);
      const previewURL = URL.createObjectURL(file);
      setPreview(previewURL);
      setLocalProfilePhoto(previewURL);
    }
  };

  const handleCancelImage = () => {
    setSelectedImage(null);
    setPreview(user?.profilePhoto || "");
    setLocalProfilePhoto(user?.profilePhoto || "");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDirty) return;
    const res = await mutateAsync({
      name: editName,
      profilePhoto: selectedImage as File || "1",
    });
    if (res) {
      setIsDialogOpen(false);
      resetDialogState();
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-8 p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <Avatar className="size-24 border">
          <AvatarImage src={localProfilePhoto || undefined} />
          <AvatarFallback>
            {user?.name?.slice(0, 1).toLocaleUpperCase()}
          </AvatarFallback>
        </Avatar>
        <Dialog
          open={isDialogOpen}
          onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (open) {
              setEditName(user?.name || "");
              setSelectedImage(null);
              setPreview(user?.profilePhoto || "");
              setLocalProfilePhoto(user?.profilePhoto || "");
              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            } else {
              resetDialogState();
              setLocalProfilePhoto(user?.profilePhoto || "");
            }
          }}
        >
          <DialogTrigger asChild>
            <Button
              variant="secondary"
              size="icon-sm"
              className="text-blue-600"
            >
              <UserRoundPen />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <DialogHeader>
                <DialogTitle>Edit Profile</DialogTitle>
                <DialogDescription>
                  Update your account information below, then save to apply your
                  changes.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-2">
                <div className="flex items-end gap-2">
                  {!user.profilePhoto ? <CInput
                    label="Profile Photo"
                    profile={true}
                    file={preview}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    ref={fileInputRef}
                  /> :
                    <div>
                      <CInput
                        label="Profile Photo"
                        profile={true}
                        file={preview}
                        onClick={() => setIsImageModalOpen(true)}
                        style={{ cursor: 'pointer' }}
                      />
                      {isImageModalOpen && (
                        <div
                          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                          onClick={() => setIsImageModalOpen(false)}
                        >
                          <div
                            className="relative bg-transparent"
                            onClick={e => e.stopPropagation()}
                          >
                            <img
                              src={preview}
                              alt="Profile Preview"
                              className="max-w-full max-h-[80vh] rounded shadow-lg"
                            />
                            <Button
                              onClick={() => setIsImageModalOpen(false)}
                              className="absolute top-2 right-2 bg-white/80 hover:bg-white  rounded-full shadow"
                              aria-label="Close"
                            >
                              <X />
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  }
                  <div className="flex items-center gap-2">
                    {selectedImage && selectedImage !== "1" && (
                      <Button
                        onClick={handleCancelImage}
                        variant="secondary"
                        type="button"
                        className="max-w-[max-content] text-red-500"
                      >
                        Cancel
                      </Button>
                    )}
                    {user.profilePhoto && <div className="flex flex-col gap-2 items-end">
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            onClick={() => setSelectedImage("1")}
                            variant="secondary"
                            type="button"
                            className="max-w-[max-content] text-red-500"
                          >
                            <Trash2 />  remove
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader className="flex flex-col items-start justify-start">
                            <AlertDialogTitle>Confirm Remove Photo</AlertDialogTitle>
                            <AlertDialogDescription className="text-start">
                              Are you sure you want to Remove Profile Photo?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <div className="flex w-full items-center justify-end gap-2">
                              <AlertDialogCancel onClick={() => setSelectedImage(null)}>Cancel</AlertDialogCancel>
                              <Button onClick={handleSave} variant="destructive" disabled={isPending}>{isPending && <Loader />} Remove</Button>
                            </div>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                      <Button
                        variant="secondary"
                        className="text-blue-500"
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Image /> Change
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          ref={fileInputRef}
                          hidden
                        />
                      </Button>
                    </div>
                    }
                  </div>
                </div>
              </div>
              <CInput
                onChange={(e) => {
                  setEditName(e.target.value);
                }}
                label="Name"
                value={editName}
                placeholder={user?.name}
              />
              {isError && (
                <span className="text-xs font-medium text-red-500">
                  {error?.message || "failed to update profile"}
                </span>
              )}
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline" type="button">
                    Cancel
                  </Button>
                </DialogClose>
                <Button
                  className="px-4"
                  type="submit"
                  disabled={!isDirty || isPending}
                >
                  {isPending && <Loader />} Save
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="flex flex-col">
        <label
          htmlFor="name"
          className="text-muted-foreground text-sm font-medium"
        >
          User Name
        </label>
        <span className="text-lg">{user?.name}</span>
      </div>
      <div className="flex flex-col">
        <label
          htmlFor="email"
          className="text-muted-foreground text-sm font-medium"
        >
          Email
        </label>
        <span className="text-lg">{user?.email}</span>
      </div>
      <div className="flex items-end justify-between gap-2">
        <div className="w-[60%]">
          <span>Logout</span>
          <p className="text-muted-foreground text-xs font-medium">
            Click the Logout button to securely end your session. You will be
            signed out of your account on this device.
          </p>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive">Logout</Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader className="flex flex-col items-start justify-start">
              <AlertDialogTitle>Confirm Logout</AlertDialogTitle>
              <AlertDialogDescription className="text-start">
                Are you sure you want to logout? This will end your session on
                this device.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <div className="flex w-full items-center justify-end gap-2">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <LogoutBtn variant="destructive" />
              </div>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default ProfileData;
