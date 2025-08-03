import React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import image from "../../assets/Images/paypal-3.svg";
import farm from "../../assets/Images/farm.jpg";
import protect from "../../assets/Images/protect.jpg";
import scams from "../../assets/Images/scams.jpg";
import young from "../../assets/Images/young.jpg";
import future from "../../assets/Images/future.jpg";
import isa from "../../assets/Images/isa.jpg";

import boost from "../../assets/Images/boost.jpg";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

function SampleNextArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "black",
        color: "white",
        borderRadius: "1vw",
      }}
      onClick={onClick}
    />
  );
}

function SamplePrevArrow(props) {
  const { className, style, onClick } = props;
  return (
    <div
      className={className}
      style={{
        ...style,
        display: "block",
        background: "black",
        color: "white",
        borderRadius: "1vw",
      }}
      onClick={onClick}
    />
  );
}

const NewsAndImpactCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    initialSlide: 3,
    slidesToScroll: 1,
    adaptiveHeight: true,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div
      style={{ width: "80vw", marginTop: "7vh" }}
      className="slider-container"
    >
      <Slider {...settings}>
        <div>
          <InforCard
            head={
              "Sowing the seeds of change: the future of our food and farming"
            }
            Img={farm}
            content={"What does the future of organic sector look like ?"}
          />
        </div>
        <div>
          <InforCard
            head={
              "How to protect your business from senior manager impersonation fraud"
            }
            Img={protect}
            content={
              "Criminals can take advantage of helpful employees by pretending to be a manager or colleague in need of assitance. Find out how to protect your colleagues, and business from falling a victim"
            }
          />
        </div>

        <div>
          <InforCard
            head={"Watch out for scams on second-hand marketplaces"}
            Img={scams}
            content={
              "Second-hand marketplaces can be rife with scams - watch out with using credit and debit cards on such platforms"
            }
          />
        </div>

        <div>
          <InforCard
            head={"Transforming the lives of young people"}
            Img={young}
            content={"What does the future of organic sector look like ?"}
          />
        </div>

        <div>
          <InforCard
            head={
              "What future generations need to thrive on a flourishing planet"
            }
            Img={future}
            content={
              "We reflect on how we can be good ancestors and nuture the next generation of changemakers"
            }
          />
        </div>

        <div>
          <InforCard
            head={"Ways to boost your financial wellbeing "}
            Img={boost}
            content={
              "We look at steps you could take to improve your financial resilience and resources if you are struggling"
            }
          />
        </div>

        <div>
          <InforCard
            head={"ISAs and end of tax year: your questions answered"}
            Img={isa}
            content={
              "Our contact team share their tips to make your ISA season as smooth as possible"
            }
          />
        </div>
      </Slider>
    </div>
  );
};

const InforCard = ({ head, Img, content }) => {
  return (
    <Card
      sx={{
        width: 300,
        height: 280, // Ensures the card has enough height for image + text
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between", // Ensures content is spread evenly
        marginBottom: "2vh",
      }}
      className="ml-[10vw] md:ml-[0vw]"
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height="200" // Adjust height to balance image and text space
          image={Img}
          alt="Example image"
          style={{ width: "300px", height: "100px" }}
          sx={{ objectFit: "cover" }}
        />
        <CardContent>
          <Typography gutterBottom variant="body1" component="div">
            {head}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {content}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default NewsAndImpactCarousel;
