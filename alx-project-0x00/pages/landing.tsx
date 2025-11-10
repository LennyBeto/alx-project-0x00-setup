import Card from "@/components/Card";
const AnyCard = Card as any;
const Landing: React.FC = () => {
  return (
    <div>
      <Card>
        <h1 className=" text-xl font-extralight">Landing Page</h1>
      </Card>
      <Card />
    </div>
  );
};
export default Landing;
