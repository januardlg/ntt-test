import { useAuthStore } from "../../store/authStore";

const DashboardContainer = () => {
  const { userData } = useAuthStore((state) => state);
  return (
    <p>
      Welcome user : {userData?.firstName} {userData?.lastName}
    </p>
  );
};

export default DashboardContainer;
