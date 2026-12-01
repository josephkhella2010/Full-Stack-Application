/* import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../store/store";

export default function HomePage() {
  const { users } = useSelector((state: RootState) => state.userSlice);
  console.log("user", users);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: "FETCH_ALL_USERS" });
  }, [dispatch]);
  return <div>HomePage</div>;
}
 */
import HeroSection from "./HeroSection/HeroSection";
import HowItWorks from "./HowItWorks/HowItWorks";
import FeaturedBooks from "./FeaturedBooks/FeaturedBooks";
import WhyChooseUs from "./WhyChooseUs/WhyChooseUs";
import JoinLibrary from "./JoinLibrary/JoinLibrary";

function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <FeaturedBooks />
      <WhyChooseUs />
      <JoinLibrary />
    </>
  );
}

export default HomePage;
