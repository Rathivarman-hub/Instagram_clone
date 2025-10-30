import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

function ViewStory() {
  const { id, tot } = useParams();
  const [story, setStory] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3000/story/${id}`)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setStory(data);
        console.log(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

 
    if (Number(id) > Number(tot) || Number(id) <= 0) {
      navigate("/");
    }
  

  return (
    <div>
      {story ? (
        <div className="d-flex align-items-center justify-content-center">
          <Link to={`http://localhost:5173/story/${Number(id) - 1}/${tot}`}>
            <i className="bi bi-caret-left-fill"></i>
          </Link>
          <img
            className="vh-100"
            style={{ width: "250px" }}
            src={`/${story.image}`}
            alt="story"
          />
          <Link to={`http://localhost:5173/story/${Number(id) + 1}/${tot}`}>
            <i className="bi bi-caret-right-fill"></i>
          </Link>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}

export default ViewStory;
