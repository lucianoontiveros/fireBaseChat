import FormProfile from "@/components/form/form-profile";

const ProfilePage = () => {
  return (
    <div>
      <h1 className="text-3xl my-5 text-center font-medium">Profile</h1>
      <div className="  max-w-3xl mx-auto p-5">
        <FormProfile />
      </div>
    </div>
  );
};

export default ProfilePage;
