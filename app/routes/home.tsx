import type { Route } from "./+types/home";
import  NavBar  from '../../component/NavBar';

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <div>
    <NavBar/>
    <h1 className="text-3xl font-bold underline">Home</h1>;
  </div>
}
