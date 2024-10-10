import { Card, CardBody, CardFooter, CardHeader, Divider, Image, Link } from "@nextui-org/react"

export default function DividerWithSmallPic() {
  return (
    <Card className="max-w-[400px]">
      <CardHeader className="flex gap-3">
        <Image
          alt="profile pic"
          height={40}
          radius="sm"
          src="https://static.promediateknologi.id/crop/20x318:1022x1719/0x0/webp/photo/p2/103/2023/08/09/IMG-20230809-WA0036-3260256567.jpg"
          width={40}
        />
        <div className="flex flex-col">
          <p className="text-md">Meow mewo</p>
          <p className="text-small text-default-500">kucing-keren.com</p>
        </div>
      </CardHeader>
      <Divider/>
      <CardBody>
        <p>Ikan hari mantebbbhhh.</p>
      </CardBody>
      <Divider/>
      <CardFooter>
        <Link
          isExternal
          showAnchorIcon
          href="google.com"
        >
          kok balik ke halaman gw yach? tambah panjang ya, gokil ih, oh nggak deng
        </Link>
      </CardFooter>
    </Card>
  )
}