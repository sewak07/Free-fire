import {
  FaBan,
  FaExclamationTriangle,
  FaShieldAlt,
} from "react-icons/fa";


const penalties = [
  {
    icon:<FaExclamationTriangle/>,
    title:"Warning",
    desc:"Minor rule violations may receive an official warning.",
  },

  {
    icon:<FaShieldAlt/>,
    title:"Point Deduction",
    desc:"Serious violations can reduce team points.",
  },

  {
    icon:<FaBan/>,
    title:"Disqualification",
    desc:"Cheating or unfair practices result in removal.",
  },
];


function PenaltySystem(){


return(

<section className="bg-black py-24">

<div className="mx-auto max-w-7xl px-6">


<h2 className="text-center text-5xl font-black mb-14">
Penalty System
</h2>


<div className="grid gap-8 md:grid-cols-3">


{penalties.map((item)=>(

<div
key={item.title}
className="
rounded-2xl
border
border-zinc-800
bg-zinc-900
p-8
text-center
hover:border-orange-500
transition
"
>

<div className="text-5xl text-orange-500 mb-5">
{item.icon}
</div>


<h3 className="text-2xl font-bold">
{item.title}
</h3>


<p className="mt-4 text-zinc-400">
{item.desc}
</p>


</div>

))}


</div>

</div>

</section>

)

}


export default PenaltySystem;