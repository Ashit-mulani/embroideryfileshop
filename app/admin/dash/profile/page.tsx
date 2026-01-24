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
import { PencilLine, UserRoundPen, Trash2, Image, X } from "lucide-react";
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
import { useAdminSendOtpForEmailChaneg, useChangeAdminEmail } from "@/lib/tanstack/admin-auth-tanstack";

export default function Profile() {
  const { user } = useAppSelector((state) => state.user);

  // --- Name and Profile Photo Editing ---
  const [editName, setEditName] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null | "1">(null);
  const [preview, setPreview] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)

  const [localProfilePhoto, setLocalProfilePhoto] = useState<string>("");

  // for showing delete confirmation dialog inside edit dialog
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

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

  // --- Email Edit + OTP ---
  const {
    mutateAsync: changeAdminEmail,
    isPending: isEmailPending,
    isError: isEmailError,
    error: emailError,
    data: emailChangeData,
    reset: resetEmailChange,
  } = useChangeAdminEmail();

  const {
    mutateAsync: sendOtp,
    isPending: isOtpPending,
    isError: isOtpError,
    error: otpError,
    reset: resetOtp,
  } = useAdminSendOtpForEmailChaneg();

  const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    if (!isEmailDialogOpen) {
      setOtp("");
      setNewEmail("");
      setOtpSent(false);
      resetOtp();
      resetEmailChange();
    }
  }, [isEmailDialogOpen, resetOtp, resetEmailChange]);

  if (!user) {
    return null;
  }

  const hasProfilePhoto = Boolean(user.profilePhoto);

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

  // Removes photo by setting selectedImage to "1" as in original, disables file input
  const handleRemoveProfilePhoto = async () => {
    setSelectedImage("1");
    setPreview("");
    setLocalProfilePhoto("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setOpenDeleteDialog(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await mutateAsync({
      name: editName,
      profilePhoto: selectedImage ? selectedImage : "1",
    });
    if (res) {
      setIsDialogOpen(false);
      resetDialogState();
    }
  };

  const onEmailDialogTrigger = async () => {
    setOtp("");
    setNewEmail("");
    setOtpSent(false);
    resetOtp();
    try {
      await sendOtp({ email: user.email as string });
      setOtpSent(true);
    } catch {
      setOtpSent(false);
    }
  };

  const handleEmailChangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp || !newEmail) return;
    try {
      await changeAdminEmail({
        email: user.email as string,
        otpCode: otp,
        newEmail: newEmail,
      });
      setIsEmailDialogOpen(false);
      setOtp("");
      setNewEmail("");
      setOtpSent(false);
    } catch {
      // Error will be handled in UI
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
            setOpenDeleteDialog(false);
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
              {/* Profile Photo Upload + Remove */}
              <div className="flex flex-col gap-2">
                <div className="flex items-end gap-2">
                  {(!hasProfilePhoto || (selectedImage && selectedImage !== "1")) ? (
                    <CInput
                      label="Profile Photo"
                      type="file"
                      accept="image/*"
                      profile={true}
                      onChange={handleFileChange}
                      file={preview}
                      ref={fileInputRef}
                    />
                  ) : (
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
                              className="absolute top-2 right-2 bg-white/80 hover:bg-white text-black  rounded-full shadow"
                              aria-label="Close"
                            >
                              <X />
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="flex items-end gap-2">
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
                    {hasProfilePhoto && (
                      <div className="flex flex-col gap-2">
                        <AlertDialog
                          open={openDeleteDialog}
                          onOpenChange={setOpenDeleteDialog}
                        >
                          <AlertDialogTrigger asChild>
                            <Button
                              onClick={() => setOpenDeleteDialog(true)}
                              variant="secondary"
                              type="button"
                              className="max-w-[max-content] text-red-500"
                            >
                              <Trash2 /> remove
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
                                <AlertDialogCancel onClick={() => setOpenDeleteDialog(false)}>Cancel</AlertDialogCancel>
                                <Button
                                  onClick={handleSave}
                                  variant="destructive"
                                  disabled={isPending}
                                >
                                  {isPending && <Loader />} Remove
                                </Button>
                              </div>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        {/* Button for changing the photo */}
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
                    )}
                  </div>
                </div>
              </div>
              {/* Name edit */}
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
                  disabled={isPending}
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
        <div className="flex items-center gap-2 w-full justify-between">
          <span className="text-lg">{user?.email}</span>
          <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
            <DialogTrigger asChild>
              <Button
                size="icon-sm"
                variant="secondary"
                className="p-1 text-blue-500"
                aria-label="Edit Email"
                onClick={async () => {
                  setIsEmailDialogOpen(true);
                  if (!otpSent) {
                    await onEmailDialogTrigger();
                  }
                }}
                disabled={isOtpPending}
              >
                <PencilLine />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Edit Email</DialogTitle>
                {otpSent ? (
                  <DialogDescription>
                    Enter the OTP sent to your current email, and provide your new email.{" "}
                    <span className="block mt-2 text-red-500 text-xs font-semibold">
                      Make sure your new email is correct and accessible, otherwise you may lose access to your account!
                    </span>
                  </DialogDescription>
                ) : (
                  <DialogDescription>
                    Sending OTP to your current email. Please wait...
                  </DialogDescription>
                )}
              </DialogHeader>
              {!otpSent ? (
                <div className="flex items-center justify-center py-6">
                  {isOtpPending ? (
                    <Loader />
                  ) : isOtpError ? (
                    <span className="text-xs text-red-500">
                      {otpError?.message || "Failed to send OTP. Please try again later."}
                    </span>
                  ) : null}
                </div>
              ) : (
                <form onSubmit={handleEmailChangeSubmit} className="flex flex-col gap-4">
                  <CInput
                    label="OTP"
                    type="number"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                  />
                  <CInput
                    label="New Email"
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="Enter your new email"
                  />
                  {isEmailError ? (
                    <span className="text-xs font-medium text-red-500">
                      {emailError?.message}
                    </span>
                  ) : null}
                  <DialogFooter className="mt-2">
                    <DialogClose asChild>
                      <Button variant="outline" type="button">
                        Cancel
                      </Button>
                    </DialogClose>
                    <Button
                      type="submit"
                      className="px-4"
                      disabled={isEmailPending || !otp || !newEmail}
                    >
                      {isEmailPending && <Loader />} Save
                    </Button>
                  </DialogFooter>
                </form>
              )}
            </DialogContent>
          </Dialog>
        </div>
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
}
