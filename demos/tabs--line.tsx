import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Demo() {
  return (
    <Tabs defaultValue="details" className="w-full max-w-sm">
      <TabsList variant="line">
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
        <TabsTrigger value="delivery">Delivery</TabsTrigger>
      </TabsList>
      <TabsContent value="details">Hand-loomed cotton, 2.5 metres.</TabsContent>
      <TabsContent value="reviews">Nobody has written a review yet.</TabsContent>
      <TabsContent value="delivery">Leaves in 2 days, free above ₹999.</TabsContent>
    </Tabs>
  )
}
