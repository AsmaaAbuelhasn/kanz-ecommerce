import { TwinOrbit } from "@/components/twin-orbit";

export default function Loading() {
  
      return <>
    <div className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center bg-[#F7F4ED] text-[#C6A66B]">
      <div className="flex items-center gap-8">
        <TwinOrbit className="size-6" />
      </div>
    </div>
    </>
  


}