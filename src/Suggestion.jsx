import axios from "axios";
import React, { useEffect, useState } from "react";

function Suggestion() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/profile")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setProfile(data);
      })
      .catch((error) => {
        console.log(error);
      });

    fetch("http://localhost:3000/suggestion")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setSuggestions(data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const follow = async (id, username) => {
    axios
      .post("http://localhost:3000/followers", { id: id, username: username })
      .then(alert("followed"))
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div>
      <div className="suggestions w-75 m-4">
        {profile ? (
          <div className="d-flex mx-3">
            <img
              className="dps rounded-circle"
              src={profile.profile_pic}
              alt=""
            />
            <h5 className="my-2">{profile.username}</h5>
            <small className="ms-auto text-primary my-2">switch</small>
          </div>
        ) : (
          <div>loading</div>
        )}
      </div>
      <div className="d-flex mx-5">
        <p className="mx-">suggested for you</p>
        <b className="ms-auto mx-5">See All</b>
      </div>

      {suggestions.length > 0 ? (
        <div>
          {suggestions.map((suggestion) => (
            <div className="my-2" key={suggestion.id}>
              <div className="d-flex mx-5 ">
                <img
                  className="rounded-circle dps "
                  src={suggestion.profile_pic}
                  alt="profile_pic"
                />
                <h6 className="m-1">{suggestion.username}</h6>
                <a
                  className="ms-auto mx-5 text-primary follow"
                  onClick={() => {
                    follow(suggestion.id, suggestion.username);
                  }}
                >
                  Follow
                </a>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div>Loading</div>
      )}
    </div>
  );
}

export default Suggestion;
