import { Card, CardBody, CardHeader, Image } from "@nextui-org/react"

export default function WithImage() {
  return (
    <Card className="max-w-[400px]">
      <CardHeader className="pb-0 pt-2 px-4 flex-col items-start">
        <p className="text-tiny uppercase font-bold">Tips harian</p>
        <small className="text-default-500">12 Langkah</small>
        <h4 className="font-bold text-large">Membuat nasi goreng yang enak</h4>
      </CardHeader>
      <CardBody className="overflow-visible py-2">
        <Image
          alt="Card background"
          className="object-cover rounded-xl"
          src="https://www.blibli.com/friends-backend/wp-content/uploads/2023/04/B300026-Cover-resep-nasi-goreng-scaled.jpg"
          width={400}
        />
      </CardBody>
    </Card>
  )
}