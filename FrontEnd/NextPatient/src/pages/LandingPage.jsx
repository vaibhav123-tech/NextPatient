import doctor_img from '../assets/doctor.webp';

const LandingPage = () => {
  return (
    <div style={styles.container}>
      <div style={styles.imageContainer}>
        <img src={doctor_img} alt="Doctor" style={styles.image} />
      </div>
      <div style={styles.textContainer}>
        <h1 style={styles.heading}>
          Your Health, Our Priority — Connect with Trusted Doctors Anytime, Anywhere
        </h1>
        <p style={styles.paragraph}>
          NextPatient makes it easy to find experienced doctors, book appointments, and consult online. 
          Manage your health with confidence, from the comfort of your home.
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    overflow:'hidden',
    alignItems: "center",
    justifyContent: "center",
    height: "calc(100vh - 80px)", // full screen minus navbar
    padding: "0 5%",
    gap: "50px",
    backgroundColor: "#e6f0ff", // light blue background
    marginTop: "2.5px", // add space below navbar
  },
  imageContainer: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop:"100px"
  },
  image: {
    width: "100%",
    maxWidth: "500px",
    borderRadius: "15px",
    objectFit: "cover",
  },
  textContainer: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "20px",
  },
  heading: {
    fontSize: "2.2rem",
    fontWeight: "700",
    color: "#0d6efd",
    marginBottom: "20px",
    lineHeight: "1.3",
  },
  paragraph: {
    fontSize: "1.1rem",
    color: "#333",
    lineHeight: "1.6",
  },
};

export default LandingPage;
