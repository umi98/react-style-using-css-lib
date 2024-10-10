import { Button, Card, CardBody, CardFooter, CardHeader, Divider, Image } from "@nextui-org/react";
import Counter from "./counter";

function Contents(props) {
  return (
    <>
      <Card className="max-w-xs sm:max-w-md md:max-w-lg mx-auto">
        <CardHeader className="flex gap-3">
          <Image
            alt="profile pic"
            height={40}
            radius="sm"
            src={props.profilePic}
            width={40}
          />
          <div className="flex flex-col">
            <p className="text-md">{props.pageTitle}</p>
            <p className="text-small text-default-500">{props.updatedAt}</p>
          </div>
        </CardHeader>
        <Divider/>
        <CardBody>
          <p>{props.sneakPeak}</p>
        </CardBody>
        <Divider/>
        <CardFooter className="flex justify-between items-center">
          <Button color="primary" variant="ghost">
            Read more
          </Button>
          <Counter />
        </CardFooter>
      </Card>
    </>
  )
}

export default function CardBox() {
  const contentss = [
    {
      id: 1,
      profilePic: "https://static.promediateknologi.id/crop/20x318:1022x1719/0x0/webp/photo/p2/103/2023/08/09/IMG-20230809-WA0036-3260256567.jpg",
      pageTitle: "Pouring Cats in Wonderland",
      updatedAt: "2 minutes ago",
      sneakPeak: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At, ..."
    },
    {
      id: 2,
      profilePic: "https://akcdn.detik.net.id/community/media/visual/2022/12/28/ilustrasi-sunset-di-bandung_169.jpeg?w=700&q=90",
      pageTitle: "Under The Vermillion Sky",
      updatedAt: "2 hours ago",
      sneakPeak: ", culpa doloremque omnis corrupti adipisci blanditiis nobis nemo repellat fugit amet. Excepturi delectus quo maxime."
    },
    {
      id: 3,
      profilePic: "https://media.craiyon.com/2023-11-06/3b0f317b26c343ea9c61a0e2168d44b1.webp",
      pageTitle: "Forgotten Sword",
      updatedAt: "5 hours ago",
      sneakPeak: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita aperiam ad, iusto, nisi dolore debitis"
    },
    {
      id: 4,
      profilePic: "https://cdn.shopify.com/s/files/1/0778/2679/files/banyan_c7f36ef7-751f-44b3-9891-364cb5a7f06f_1024x1024.jpg?16096657562656961956",
      pageTitle: "Banyan Tree",
      updatedAt: "10 hours ago",
      sneakPeak: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At, ..."
    },
    {
      id: 5,
      profilePic: "https://bobwellsnursery.com/wp-content/uploads/2021/02/magnolia.png",
      pageTitle: "White Petals",
      updatedAt: "12 hours ago",
      sneakPeak: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At, ..."
    },
  ];

  return (
    <div className="gap-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {contentss.map(content => (
        <Contents
          profilePic={content.profilePic}
          pageTitle={content.pageTitle} 
          updatedAt={content.updatedAt} 
          sneakPeak={content.sneakPeak} 
        />
      ))}
    </div>
  )
}