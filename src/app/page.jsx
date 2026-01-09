// // import { Button } from "@/components/Button";
// // import { Status } from "@/components/Status";

// // const HomePage = () => {
// //   return (
// //     <div>
// //       <Status stock={-1} />
// //     </div>
// //   );
// // };

// // export default HomePage;

// // const Status = ({ stock }) => {
// //   return (
// //     <div>
// //       {stock > 0 ? (
// //         <p className="text-red-500">Out stock</p>
// //       ) : (
// //         <p className="text-blue-500">In stock</p>
// //       )}
// //     </div>
// //   );
// // };

// // "use client";
// // import { useState } from "react";

// // export default function Home() {
// //   const [num, setNum] = useState(0);

// //   const increment = () => {
// //     setNum(num + 1);
// //   };
// //   const decrease = () => {
// //     setNum(num - 1);
// //   };
// //   const reset = () => {
// //     setNum(0);
// //   };
// //   return (
// //     <div className="ml-20">
// //       <button className="bg-red-500 text-3xl italic flex " onClick={increment}>
// //         num +
// //       </button>
// //       <button
// //         className="bg-yellow-500 text-3xl italic flex "
// //         onClick={decrease}
// //       >
// //         num -
// //       </button>
// //       <button className="bg-black-500 text-3xl italic flex" onClick={reset}>
// //         num =
// //       </button>
// //       <h1>{num}</h1>
// //     </div>
// //   );
// // }
// "use client";
// import { useState } from "react";
// export default function Home() {
//   return (
//     <div className="bg-pink-300 h-screen flex justify-center items-center">
//       <BirthdayList />
//     </div>
//   );
// }

// const birthday = [
//   {
//     id: 1,
//     name: "bold",
//     image: "https://picsum.photos/id/1/200/200",
//     age: 10,
//   },
// ];
// export const BirthdayList = () => {
//   const [birthdayList, setBirthdayList] = useState(birthday);
//   const clearlist = () => {
//     setBirthdayList([]);
//   };

//   return (
//     <div className="p-10 bg-white">
//       <h1 className="text-3xl font-semibold mb-8">
//         {birthday.length} Birthday Today
//       </h1>
//       <div className="flex flex-col gap-4">
//         {birthdayList.map(({ id, name, age, image }) => (
//           <BirthdayListItem key={id} name={name} age={age} image={image} />
//         ))}
//       </div>
//       <button
//         onClick={clearlist}
//         className="bg-pink-300 text-white w-full p-3 font-semibold text-xl cursor-pointer gap-1"
//       >
//         Clear List
//       </button>
//     </div>
//   );
// };
// const BirthdayListItem = ({ name, age, image }) => {
//   return (
//     <div className="flex gap-4 items-center w-134">
//       <img className="w-20 h-20 rounded-full" src={image} alt="profile" />
//       <div>
//         <h2 className="text-2xl font-bold">{name}</h2>
//         <p className="text-gray-500">{age} age</p>
//       </div>
//     </div>
//   );
// };

"use client";

import { useState } from "react";

const listArr = [
  {
    id: 1,
    price: "$2595",
    image: "https://www.course-api.com/images/tours/tour-1.jpeg",
    description:
      " Paris is synonymous with the finest things that culture can offer — in  art, fashion, food, literature, and ideas. On this tour, your Paris-savvy Rick Steves guide will immerse you in the very best of the City of Light: the masterpiece-packed Louvre and Orsay museums, resilient Notre-Dame Cathedral, exquisite Sainte-Chapelle, and extravagant Palace of Versailles. You'll also enjoy guided neighborhood walks through the city's historic heart as well as quieter moments to slow down and savor the city's intimate cafés, colorful markets, and joie de vivre. Join us for the Best of Paris in 7 Days!",
    title: "Best of Paris in 7 Days Tour",
  },
  {
    id: 2,
    price: " $1995",
    image: "https://www.course-api.com/images/tours/tour-2.jpeg",
    description:
      "Rick Steves' Best of Ireland tour kicks off with the best of Dublin, followed by Ireland's must-see historical sites, charming towns, music-filled pubs, and seaside getaways — including Kinsale, the Dingle Peninsula, the Cliffs of Moher, the Aran Islands, Galway, Connemara, Giant's Causeway, and the compelling city of Belfast. All along the way, Rick's guides will share their stories to draw you in to the Emerald Isle, and the friendliness of the people will surely steal your heart. Join us for the Best of Ireland in 14 Days!",
    title: "Best of Ireland in 14 Days Tour",
  },
  {
    id: 3,
    price: "$3895",
    image: "https://www.course-api.com/images/tours/tour-3.jpeg",
    description:
      " Let's go where classical music, towering castles, and the-hills-are-alive scenery welcome you to the gemütlichkeit of Bavaria and opulence of Austria's Golden Age. Your Rick Steves guide will bring this region's rich history and culture to life in festive Munich, Baroque Salzburg, sparkling Lake Hallstatt, monastic Melk, the blue Danube, and royal Vienna — with cozy villages and alpine vistas all along the way. Join us for the Best of Munich, Salzburg & Vienna in 8 Days",
    title: "Best of Salzburg & Vienna in 8 Days Tour",
  },
  {
    id: 4,
    price: "$2695",

    image: "https://www.course-api.com/images/tours/tour-4.jpeg",
    description:
      " Our Rome tour serves up Europe's most intoxicating brew of dazzling art, earth-shaking history, and city life with style. On this Rome vacation, your tour guide will resurrect the grandeur of ancient Rome's Colosseum, Forum, Pantheon, and nearby Ostia Antica. From the Renaissance and Baroque eras, you'll marvel at St. Peter's Basilica, the Vatican Museums, Sistine Chapel, and Borghese Gallery. You'll also enjoy today's Rome, with neighborhood walking tours, memorable restaurants, and time to explore on your own. Join us for the Best of Rome in 7 Days!",
    title: "Best of Rome in 7 Days Tour",
  },
  {
    id: 5,
    price: "$2095",
    image: "https://www.course-api.com/images/tours/tour-5.jpeg",
    description:
      "Starting in the colorful port city of Gdańsk, you'll escape the crowds and embrace the understated elegance of ready-for-prime-time Poland for 10 days. With an expert Rick Steves guide at your side, you'll experience mighty Malbork castle, the cobbly-cute village of Toruń, Poland's contemporary capital of Warsaw, the spiritual Jasna Góra Monastery, and charming Kraków — Poland's finest city. In this land of surprises — so trendy and hip, yet steeped in history — there's so much to discover. Join us for the Best of Poland in 10 Days",
    title: "Best of Poland in 10 Days Tour",
  },
];

export default function Home() {
  const [list, setList] = useState(listArr);
  console.log(list);

  const onSelect = (id) => {
    const newListArr = list.filter((listItem) => listItem.id !== id);

    setList(newListArr);
  };
  const onReset = () => {
    setList(listArr);
  };

  return (
    <div className="flex flex-col justify-center items-center">
      <div className="flex justify-center text-4xl underline underline-offset-16 pb-6 decoration-green-500">
        Our Tours
      </div>

      <div className="flex-1 grid grid-cols-3 gap-8 w-fit mx-auto">
        {list.map(({ id, name, image, description, title, price }) => (
          <Tourlist
            key={id}
            id={id}
            name={name}
            image={image}
            onSelect={onSelect}
            description={description}
            title={title}
            price={price}
          />
        ))}
      </div>
      <button
        className="flex justify-center items-center border p-2 bg-green-500 text-white rounded-lg"
        onClick={onReset}
      >
        Reset
      </button>
    </div>
  );
}

const Tourlist = ({ id, name, image, onSelect, description, title, price }) => {
  const [isShowMore, setIsShowMore] = useState(false);
  let newText = !isShowMore ? description.slice(0, 200) : description;
  const showMore = () => {
    setIsShowMore(true);
  };
  const showLess = () => {
    setIsShowMore(false);
  };

  return (
    <div className="bg-white w-75 shadow-2xl/25">
      <div className="flex-1">
        <h1>{name}</h1>
        <div className="relative">
          <span className="absolute text-white flex right-0 bg-green-500">
            {price}
          </span>
          <img className="size-75 rounded-md " src={image} alt="Places" />
        </div>

        {/* <div className="border"></div> */}
        <div className="p-5 flex flex-col gap-2.5">
          <h2 className="text-2xl">{title}</h2>
          <p className=" italic text-gray-600 ">{newText}</p>
          {isShowMore ? (
            <button className="bg-green-200  " onClick={showLess}>
              show less
            </button>
          ) : (
            <button className="bg-green-400" onClick={showMore}>
              show more
            </button>
          )}

          <button
            className="py-2 px-3 bg-pink-400 "
            onClick={() => onSelect(id)}
          >
            delete
          </button>
        </div>
      </div>
    </div>
  );
};
