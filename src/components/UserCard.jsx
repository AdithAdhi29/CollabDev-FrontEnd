import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";
import { BASE_URL } from "../utils/constants";
import axios from "axios";

const UserCard = ({ user }) => {
  const { _id, firstName, secondName, profileURL, about, gender, age } = user;
  const dispatch = useDispatch();

  const handleSendRequest = async (status, userId) => {
    try {
      console.log(userId);
      const res = await axios.post(
        BASE_URL + "/request/send/" + status + "/" + userId,
        {},
        { withCredentials: true }
      );
      console.log(res);
      dispatch(removeUserFromFeed(userId));
    } catch (err) {}
  };

  return (
    <div className="flex justify-center py-5">
      <div className="card bg-base-300 w-96 shadow-sm">
        <figure className="px-10 pt-10 h-56">
          <img src={profileURL} alt="Photo" className="rounded-xl" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{firstName + " " + secondName}</h2>
          {age && gender && <p>{age + ", " + gender}</p>}
          <p>{about}</p>
          <div className="card-actions flex justify-center">
            <button
              className="btn btn-primary"
              onClick={() => handleSendRequest("ignored", _id)}
            >
              Ignore
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => handleSendRequest("interested", _id)}
            >
              Interested
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
