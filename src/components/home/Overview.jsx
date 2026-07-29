import {
FaTrophy,
FaUsers,
FaGamepad,
FaCoins
} from "react-icons/fa";

import tournament from "../../data/tournament";

function Overview(){

const cards=[

{
icon:<FaTrophy/>,
title:"Prize Pool",
value:tournament.prizePool
},

{
icon:<FaUsers/>,
title:"Teams",
value:tournament.slots
},

{
icon:<FaGamepad/>,
title:"Mode",
value:tournament.mode
},

{
icon:<FaCoins/>,
title:"Entry Fee",
value:tournament.entryFee
}

];

return(

<section className="py-20">

<div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-4">

{

cards.map(card=>(

<div
key={card.title}

className="rounded-xl border border-zinc-800 bg-zinc-900 p-8 text-center transition hover:-translate-y-2 hover:border-orange-500">

<div className="mb-4 flex justify-center text-5xl text-orange-500">

{card.icon}

</div>

<h3 className="text-xl font-bold">

{card.title}

</h3>

<p className="mt-3 text-2xl text-orange-500">

{card.value}

</p>

</div>

))

}

</div>

</section>

)

}

export default Overview;