import { useProfileStore } from "./store/profileStore";

const Profile = () => {
    const profile = useProfileStore((state) => state.profile);

    if (!profile) return <p className="text-center p-6 mt-10">No profile saved yet.</p>;

    return (
        <div className="max-w-sm mx-auto mt-10 p-6 rounded-xl shadow-lg bg-gray-200">
            <h1 className="text-2xl font-bold mb-4">Profile</h1>
            <p>First Name: {profile.firstName}</p>
            <p>Last Name: {profile.lastName}</p>
            <p>Email: {profile.email}</p>
            <p>Age: {profile.age}</p>
        </div>
    );
}

export default Profile;
