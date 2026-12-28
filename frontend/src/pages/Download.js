import React, { useEffect, useState } from "react";
import back from "./breads.jpg";
import Footer from "./Footer";
import park from "./edu.PNG";
import r1 from "./r1.jpg";
import r2 from "./r2.jpg";
import r3 from "./r3.jpg";
import backs from "./footimg.jpg";
import r4 from "./r4.jpg";
import Header from "./Header";
const Download = () => {
  const backgroundStyle = {
    backgroundImage: `url('/static/media/breads.png')`,
  };
  const backgroundStyles = {
    backgroundImage: `url(${backs})`,
  };
  return (
    <>
     <Header />
      <main>
        <div
          class="breadcrumb-area pt-215 pb-140 mb-110 pb-130"
          // data-background="assets/img/bg/breadcrumb_bg.webp"
          style={backgroundStyle}
        >
          <div class="container">
            <div class="breadcrumb-content text-center">
              <h3 class="breadcrumb-title"> Download your software</h3>
              <div class="breadcrumb-trail">
                <nav>
                  <ul class="trail-items">
                    <li class="trail-item">
                      <a href="/">
                        <span>Home</span>
                      </a>
                    </li>
                    <li class="trail-item">
                      <span>Download</span>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>

        <div class="feature-area pb-165">
          <div class="container">
            <div class="row mb-45">
              <div class="col-xxl-12">
                <div class="section-title-2 text-center">
                  <h3 class="s-title visile-br-lg" style={{ color: "#042954" }}>
                    Download your school management software
                  </h3>
                  <p class="s-desc" style={{ color: "#042954" }}>
                    Dear Schools, do you want to have fun and ease while
                    accessing your portal, then this desktop app will be useful
                    for you too. To support you and make your school processess
                    seamless, we’ve developed a DESKTOP APP you can install on
                    your school systems or personal computer. Our Mobile App is
                    also coming soon
                  </p>
                </div>
              </div>
            </div>
            <div class="row">
              <div
                class="col-xxl-4 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"
                data-wow-delay=".2s"
              >
                <div class="single-feature-2 mb-55">
                  <div class="feature-icon-2">
                    <img
                      src="assets/img/service/mac.png"
                      alt="image not found"
                    />
                  </div>
                  <div class="feature-content-2">
                    <h4 class="feature-content-title-2">
                      <a style={{ color: "#042954" }}>Download for Mac OS</a>
                    </h4>
                    <p
                      class="feature-content-desc-2"
                      style={{ color: "#042954" }}
                    >
                      <a
                        href="https://edupros.s3.amazonaws.com/Edupro-1.0.0.dmg"
                        download
                      >
                        <button
                          variant="contained"
                          style={{
                            backgroundColor: "#042954",
                            padding: "15px",
                            border: "none",
                            color: "white",
                            margin: "auto",
                            paddingRight: "100px",
                            paddingLeft: "100px",
                            borderRadius: "20px",
                          }}
                        >
                          Download
                        </button>
                      </a>
                    </p>
                  </div>
                </div>
              </div>
              <div
                class="col-xxl-4 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"
                data-wow-delay=".4s"
              >
                <div class="single-feature-2 mb-55">
                  <div class="feature-icon-2">
                    <img
                      src="assets/img/service/window.png"
                      alt="image not found"
                    />
                  </div>
                  <div class="feature-content-2">
                    <h4 class="feature-content-title-2">
                      <a style={{ color: "#042954" }}>
                        Download for Windows OS
                      </a>
                    </h4>
                    <p
                      class="feature-content-desc-2"
                      style={{ color: "#042954" }}
                    >
                      <a
                       href="https://eduprodotng.s3.eu-north-1.amazonaws.com/Edu+Pro+Solution+1.0.0.exe"
                        download
                      >
                        <button
                          variant="contained"
                          style={{
                            backgroundColor: "#042954",
                            padding: "15px",
                            border: "none",
                            color: "white",
                            margin: "auto",
                            paddingRight: "100px",
                            paddingLeft: "100px",
                            borderRadius: "20px",
                          }}
                        >
                          Download
                        </button>
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              <div class="col-xxl-4 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay=".8s">
  <div class="single-feature-2 mb-55">
    <div class="feature-icon-2">
      <img src="assets/img/service/window.png" alt="Windows app" />
    </div>
    <div class="feature-content-2">
      <h4 class="feature-content-title-2">
        <a style={{ color: "#042954" }}>Download JAMB CBT for Windows</a>
      </h4>
      <p class="feature-content-desc-2" style={{ color: "#042954" }}>
        <a
          // href="https://drive.usercontent.google.com/download?id=17a_MWo-z6v6VInIkBRKIu0M6dCojpedu&export=download&confirm=t"
          // href="https://drive.usercontent.google.com/download?id=1qVrlOGObORp9AGyIqizTQxUW5s6FJVwL&export=download&confirm=t"
             href="https://drive.usercontent.google.com/download?id=1E4Qov9NsJF9gfej402UHmLFAmqbEcbK6&export=download&confirm=t"
       
  target="_blank"
  rel="noopener noreferrer"
        > 
          <button
            style={{
              backgroundColor: "#042954",
              padding: "15px",
              border: "none",
              color: "white",
              margin: "auto",
              paddingRight: "100px",
              paddingLeft: "100px",
              borderRadius: "20px",
            }}
          >
            Download
          </button>
        </a>
      </p>
    </div>
  </div>
</div>
              <div
                class="col-xxl-4 col-xl-4 col-lg-4 col-md-6 wow fadeInUp"
                data-wow-delay=".6s"
              >
                <div class="single-feature-2 mb-55">
                  <div class="feature-icon-2">
                    <img
                      src="assets/img/service/linus1.jpeg"
                      alt="image not found"
                    />
                  </div>
                  <div class="feature-content-2">
                    <h4 class="feature-content-title-2">
                      <a style={{ color: "#042954" }}>Download for Linux OS</a>
                    </h4>
                    <p
                      class="feature-content-desc-2"
                      style={{ color: "#042954" }}
                    >
                      <a
                        href="https://edupros.s3.amazonaws.com/Edupro-1.0.0.dmg"
                        download
                      >
                        <button
                          variant="contained"
                          style={{
                            backgroundColor: "#042954",
                            padding: "15px",
                            border: "none",
                            color: "white",
                            margin: "auto",
                            paddingRight: "100px",
                            paddingLeft: "100px",
                            borderRadius: "20px",
                          }}
                        >
                          Download
                        </button>
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div class="client-area pt-40 pb-115 mb-110" data-bg-color="#eeeff4">
          <div class="container">
            <div class="row">
              <div class="col-xxl-12">
                <div class="client-s-title-parent mb-28">
                  <h4 class="client-s-title">
                    6 Tips to
                    <br />
                    Our satisfy your clients
                  </h4>
                </div>
              </div>
              <div class="row">
                <div class="col-xxl-12">
                  <div class="brand-active-2 swiper-container">
                    <div class="swiper-wrapper">
                      <div class="single-brand swiper-slide">
                        <img
                          src="assets/img/brand/band-1-1.webp"
                          width="105"
                          alt="image not found"
                        />
                      </div>
                      <div class="single-brand swiper-slide">
                        <img
                          src="assets/img/brand/brand-1-2.webp"
                          width="105"
                          alt="image not found"
                        />
                      </div>
                      <div class="single-brand swiper-slide">
                        <img
                          src="assets/img/brand/brand-1-3.webp"
                          width="105"
                          alt="image not found"
                        />
                      </div>
                      <div class="single-brand swiper-slide">
                        <img
                          src="assets/img/brand/brand-1-4.webp"
                          width="105"
                          alt="image not found"
                        />
                      </div>
                      <div class="single-brand swiper-slide">
                        <img
                          src="assets/img/brand/brand-1-5.webp"
                          width="105"
                          alt="image not found"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        {/* <div class="team-area pb-130">
          <div class="container">
            <div class="row mb-45">
              <div class="col-xxl-12">
                <div class="section-title-2 text-center">
                  <h3
                    class="s-title wow fadeInUp visile-br-lg"
                    data-wow-delay=".2s"
                  >
                    Meet our
                    <br />
                    The team member
                  </h3>
                  <p class="s-desc wow fadeInUp" data-wow-delay=".4s">
                    Naff the little rotter have gutted mate James cuppa baking
                    legged.
                  </p>
                </div>
              </div>
            </div>
            <div class="row mb-45">
              <div
                class="col-xxl-4 col-xl-4 col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
                data-wow-delay=".2s"
              >
                <div class="single-team mb-30">
                  <div class="thumb">
                    <img
                      src="assets/img/team/team-1.webp"
                      alt="image not found"
                    />
                  </div>
                  <div class="content text-center">
                    <div class="team-desc">
                      <a href="team.html" class="job">
                        Marketing
                      </a>
                      <h5>
                        <a href="team-details.html" class="title">
                          Druid Wensleydale
                        </a>
                      </h5>
                    </div>
                    <div class="team-social">
                      <a href="#">
                        <i class="fab fa-facebook-f"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-twitter"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-pinterest-p"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-vimeo-v"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="col-xxl-4 col-xl-4  col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
                data-wow-delay=".4s"
              >
                <div class="single-team mb-30">
                  <div class="thumb">
                    <img
                      src="assets/img/team/team-2.webp"
                      alt="image not found"
                    />
                  </div>
                  <div class="content text-center">
                    <div class="team-desc">
                      <a href="team.html" class="job">
                        Teacher
                      </a>
                      <h5>
                        <a href="team-details.html" class="title">
                          Suraiya akter rika
                        </a>
                      </h5>
                    </div>
                    <div class="team-social">
                      <a href="#">
                        <i class="fab fa-facebook-f"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-twitter"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-pinterest-p"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-vimeo-v"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div
                class="col-xxl-4  col-xl-4  col-lg-4 col-md-6 col-sm-6 wow fadeInUp"
                data-wow-delay=".6s"
              >
                <div class="single-team mb-30">
                  <div class="thumb">
                    <img
                      src="assets/img/team/team-3.webp"
                      alt="image not found"
                    />
                  </div>
                  <div class="content text-center">
                    <div class="team-desc">
                      <a href="team.html" class="job">
                        Designer
                      </a>
                      <h5>
                        <a href="team-details.html" class="title">
                          Malcolm Function
                        </a>
                      </h5>
                    </div>
                    <div class="team-social">
                      <a href="#">
                        <i class="fab fa-facebook-f"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-twitter"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-pinterest-p"></i>
                      </a>
                      <a href="#">
                        <i class="fab fa-vimeo-v"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-xxl-12">
                <div class="text-center">
                  <a href="team.html" class="team-action-btn">
                    View All Team <i class="fal fa-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </main>
      <footer class="footer-area pt-90">
        <div class=" container pb-80 has-border-bottom">
          <div class="footer-1">
            <div class="row">
              <div class="col-xxl-4 col-xl-4 col-lg-4 order-last col-sm-12 order-lg-first">
                <div
                  class="footer-widget wow fadeInUp mb-30 mb-md-0"
                  data-wow-delay=".2s"
                >
                  <div class="logo mb-20">
                    <a href="/">
                      <img
                        src={park}
                        alt="image not found"
                        style={{ width: "100px", height: "30px" }}
                      />
                    </a>
                  </div>
                  <p class="mb-25" style={{ color: "#042954" }}>
                    Your solution to school management hurdles. It has
                    encompassing features that makes school administration
                    stress-free.
                  </p>
                  <div class="sasup-footer-widget-contact-4 mb-25">
                    <a style={{ color: "#042954" }}>
                      <svg
                        width="19"
                        height="19"
                        viewBox="0 0 19 19"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M17.9745 14.8805C17.9745 15.1865 17.9065 15.501 17.762 15.807C17.6175 16.113 17.4305 16.402 17.184 16.674C16.7675 17.133 16.3085 17.4645 15.79 17.677C15.28 17.8895 14.7275 18 14.1325 18C13.2655 18 12.339 17.796 11.3615 17.3795C10.384 16.963 9.4065 16.402 8.4375 15.6965C7.46 14.9825 6.5335 14.192 5.6495 13.3165C4.774 12.4325 3.9835 11.506 3.278 10.537C2.581 9.568 2.02 8.599 1.612 7.6385C1.204 6.6695 1 5.743 1 4.859C1 4.281 1.102 3.7285 1.306 3.2185C1.51 2.7 1.833 2.224 2.2835 1.799C2.8275 1.2635 3.4225 1 4.0515 1C4.2895 1 4.5275 1.051 4.74 1.153C4.961 1.255 5.1565 1.408 5.3095 1.629L7.2815 4.4085C7.4345 4.621 7.545 4.8165 7.6215 5.0035C7.698 5.182 7.7405 5.3605 7.7405 5.522C7.7405 5.726 7.681 5.93 7.562 6.1255C7.4515 6.321 7.29 6.525 7.086 6.729L6.44 7.4005C6.3465 7.494 6.304 7.6045 6.304 7.7405C6.304 7.8085 6.3125 7.868 6.3295 7.936C6.355 8.004 6.3805 8.055 6.3975 8.106C6.5505 8.3865 6.814 8.752 7.188 9.194C7.5705 9.636 7.9785 10.0865 8.4205 10.537C8.8795 10.9875 9.3215 11.404 9.772 11.7865C10.214 12.1605 10.5795 12.4155 10.8685 12.5685C10.911 12.5855 10.962 12.611 11.0215 12.6365C11.0895 12.662 11.1575 12.6705 11.234 12.6705C11.3785 12.6705 11.489 12.6195 11.5825 12.526L12.2285 11.8885C12.441 11.676 12.645 11.5145 12.8405 11.4125C13.036 11.2935 13.2315 11.234 13.444 11.234C13.6055 11.234 13.7755 11.268 13.9625 11.3445C14.1495 11.421 14.345 11.5315 14.5575 11.676L17.371 13.6735C17.592 13.8265 17.745 14.005 17.8385 14.2175C17.9235 14.43 17.9745 14.6425 17.9745 14.8805Z"
                          stroke="#FF785A"
                          stroke-width="1.5"
                          stroke-miterlimit="10"
                        />
                        <path
                          d="M15.0253 6.95059C15.0253 6.44059 14.6258 5.65859 14.0308 5.02109C13.4868 4.43459 12.7643 3.97559 12.0503 3.97559"
                          stroke="#FF785A"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M18.0003 6.95C18.0003 3.6605 15.3398 1 12.0503 1"
                          stroke="#FF785A"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                      +(234) 703 841 2640, +(234) 816 505 1826
                    </a>
                    <a style={{ color: "#042954" }}>
                      <svg
                        width="20"
                        height="18"
                        viewBox="0 0 20 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M1 6C1 2.85 2.8 1.5 5.5 1.5H14.5C17.2 1.5 19 2.85 19 6V12.3C19 15.45 17.2 16.8 14.5 16.8H5.5"
                          stroke="#FF785A"
                          stroke-width="1.5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M14.5 6.44971L11.683 8.69971C10.756 9.43771 9.235 9.43771 8.308 8.69971L5.5 6.44971"
                          stroke="#FF785A"
                          stroke-width="1.5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M1 13.1997H6.4"
                          stroke="#FF785A"
                          stroke-width="1.5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M1 9.6001H3.7"
                          stroke="#FF785A"
                          stroke-width="1.5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>{" "}
                      <span
                        class="__cf_email__"
                        data-cfemail="e088858c8c8fa09381939590ce838f8d"
                        style={{ color: "#042954" }}
                      >
                        info@edupro.com.ng
                      </span>
                    </a>
                  </div>
                  <div class="sasup-footer-widget-social-link-4">
                    <h5 class="title">Follow Us</h5>
                    <a href="https://facebook.com/edu_school_solution">
                      <i class="fab fa-facebook-f"></i>
                    </a>
                    <a href="https://instagram.com/eduprosolution">
                      <i class="fab fa-instagram"></i>
                    </a>
                    <a href="#">
                      <i class="fab fa-linkedin-in"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div class="col-xxl-8 col-xl-8 col-lg-8">
                <div class="row mb-30 mb-lg-0">
                  <div class="col-xxl-4 col-xl-4 col-lg-4 col-md-4 col-sm-6">
                    <div
                      class="footer-widget wow fadeInUp mb-30 mb-md-0"
                      data-wow-delay=".4s"
                    >
                      <h5 style={{ color: "#042954" }}>Overview</h5>
                      <ul>
                        <li></li>
                        <li>
                          <a href="/" style={{ color: "#042954" }}>
                            Home
                          </a>
                        </li>
                        <li>
                          <a href="/about" style={{ color: "#042954" }}>
                            About
                          </a>
                        </li>
                        <li>
                          <a href="/pricing" style={{ color: "#042954" }}>
                            Pricing
                          </a>
                        </li>
                        <li>
                          <a href="/services" style={{ color: "#042954" }}>
                            Services
                          </a>
                        </li>
                        <li>
                          <a href="/" style={{ color: "#042954" }}>
                            Team
                          </a>
                        </li>
                        <li>
                          <a href="/contact" style={{ color: "#042954" }}>
                            Contact Us
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div
                    class="col-xxl-4 col-xl-4 col-lg-4 col-md-4 col-sm-6 wow fadeInUp"
                    data-wow-delay=".6s"
                  >
                    <div class="footer-widget">
                      <h5 style={{ color: "#042954" }}> Quick Links</h5>
                      <ul>
                        <li></li>
                        <li>
                          <a href="/" style={{ color: "#042954" }}>
                            Privacy policy
                          </a>
                        </li>
                        <li>
                          <a href="/" style={{ color: "#042954" }}>
                            Terms
                          </a>
                        </li>
                        <li>
                          <a href="/" style={{ color: "#042954" }}>
                            Help
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div class="col-xxl-3 col-xl-3 col-lg-6 col-md-6">
                    <div class="sasup-footer-widget-4 sasup-footer-widget-4-2 mb-40">
                      <h5
                        class="sasup-footer-widget-title-4"
                        style={{ color: "#042954" }}
                      >
                        Newsletter
                      </h5>
                      <div class="sasup-newspaper-form-4 mt-35">
                        <form action="#" class="mb-15">
                          <input
                            type="email"
                            placeholder="Email"
                            name="email"
                            id="email"
                          />
                          <button type="submit">Submit</button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Download;
