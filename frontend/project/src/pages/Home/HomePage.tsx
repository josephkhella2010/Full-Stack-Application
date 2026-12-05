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

import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import FeaturedBooks from "./childComponent/FeaturedBooks";
import HeroSection from "./childComponent/HeroSection";
import HowItWorks from "./childComponent/HowItWorks";
import JoinLibrary from "./childComponent/JoinLibrary";
import WhyChooseUs from "./childComponent/WhyChooseUs";

function HomePage() {
  const userStore = useSelector(
    (state: RootState) => state.userSlice.userStore
  );
  const token = userStore?.token;
  console.log("token", token);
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
