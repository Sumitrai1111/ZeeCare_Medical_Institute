import React from "react";

const Biography = ({ imageUrl }) => {
  return (
    <div className="conatiner biography">
      <div className="banner">
        <img src={imageUrl} alt="aboutImg" />
      </div>
      <div className="banner">
        <p>Biography</p>
        <h3>Who We Are</h3>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusantium,
          labore? Totam odio quae debitis fugit, iusto quas consequuntur
          assumenda deleniti tempora suscipit, esse dignissimos necessitatibus
          ullam sit ab sequi a, temporibus aspernatur aut blanditiis quam saepe
          facere explicabo quaerat. Expedita molestiae aut quas laboriosam
          explicabo perferendis error velit minus inventore!
        </p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <p>Lorem ipsum dolor sit amet.</p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Non nostrum
          similique cupiditate dolores numquam laudantium quibusdam rem enim
          deserunt amet! Mollitia velit eaque in, quasi nemo aliquid distinctio
          sed. Distinctio pariatur ipsa eum deserunt corrupti.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis
          voluptatum eligendi deserunt.
        </p>
        <p>Lorem, ipsum dolor.</p>
      </div>
    </div>
  );
};

export default Biography;
