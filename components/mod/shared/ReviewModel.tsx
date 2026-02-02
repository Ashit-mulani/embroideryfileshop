'use client'

import { addReview } from "@/api/user-order-api"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { assert } from "console"
import { useState } from "react"
import { Rating } from "react-simple-star-rating"
import { toast } from "sonner"

const ReviewModel = ({ productId }: { productId: string }) => {

    if (!productId) {
        return null
    }

    const [open, setOpen] = useState(false)
    const [rating, setRating] = useState<number>(0);
    const [review, setReview] = useState<string>("");

    const handleRating = (value: number) => {
        setRating(value);
    };

    const handleSubmit = async () => {
        if (!rating || !productId) {
            return
        }
        addReview(productId, {
            rating,
            review
        })
        setRating(0)
        setReview('')
        setOpen(false)
    };

    return (
        <Dialog open={open} onOpenChange={() => {
            setOpen(!open)
        }}>
            <DialogTrigger asChild>
                <Button variant="link" size='sm' className="text-blue-500 text-xs">
                    Rate This product
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        Rate and Review
                    </DialogTitle>
                    <DialogDescription>
                        Share your feedback and help others make better decisions by rating this product.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-2">
                    <span className="font-medium text-sm">Rating</span>
                    <div className="flex">
                        <Rating
                            onClick={handleRating}
                            initialValue={rating}
                            iconsCount={5}
                            allowFraction
                            fillColor="#facc15"
                            emptyColor="#e5e7eb"
                            SVGstyle={{ display: "inline" }}
                        />
                    </div>
                    <span className="font-medium text-sm mt-4">Your Review</span>
                    <textarea
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        className="min-h-[80px] rounded border px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Write your review here..."
                    />
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant='outline'>
                            Close
                        </Button>
                    </DialogClose>
                    <Button onClick={handleSubmit}>
                        Submit
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default ReviewModel