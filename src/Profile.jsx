import React, { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [followers, setFollowers] = useState([]);
  const [unfollowed, setUnfollowed] = useState(0);
  useEffect(() => {
    axios
      .get("http://localhost:3000/profile")
      .then((response) => {
        setProfile(response.data);
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
      });

    axios
      .get("http://localhost:3000/followers")
      .then((response) => {
        setFollowers(response.data);
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [unfollowed]);

  function onchange(e) {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }
  const update = async () => {
    axios
      .put("http://localhost:3000/profile", profile)
      .then(console.log("updated"))
      .catch((error) => console.log(error));
  };
  const unfollow = async (id) => {
    axios
      .delete(`http://localhost:3000/followers/${id}`)
      .then(alert("unfollowed"))
      .then(setUnfollowed(!unfollowed))
      .catch((error) => console.log(error));
  };
  return (
    <div className="m-5">
      {profile ? (
        <div>
          <img
            src={profile.profile_pic}
            className="profile rounded-circle"
            alt=""
          />
          <h5>{profile.username}</h5>
          <input
            type="text"
            value={profile.username}
            name="username"
            onChange={onchange}
            className="form-control my-4"
          />
          <input
            type="text"
            value={profile.profile_pic}
            name="profile_pic"
            onChange={onchange}
            className="form-control"
          />
          <button className="btn btn-primary my-4" onClick={update}>
            Update
          </button>
        </div>
      ) : (
        <div>Loading</div>
      )}
      {followers.length > 0 ? (
        followers.map((follower) => (
          <div key={follower.id} className="d-flex">
            <p>{follower.username}</p>
            <button
              className="btn btn-danger ms-auto my-2"
              onClick={() => {
                unfollow(follower.id);
              }}
            >
              Unfollow
            </button>
          </div>
        ))
      ) : (
        <div>Loading follower</div>
      )}
    </div>
  );
}

export default Profile;
