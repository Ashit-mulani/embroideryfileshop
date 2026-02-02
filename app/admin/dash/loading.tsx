import { Loader } from "@/components/other/Loader";


export default function loading() {
    return (
        <div className="flex w-full h-20 items-center justify-center">
            <Loader size={20} className="animate-spin" />
        </div>
    )
}

