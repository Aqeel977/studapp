import React, { useState, useEffect } from "react";
import axios from "axios";

const Location = () => {
  const [ip, setIp] = useState(null); // State to hold the IP address
  const [geoData, setGeoData] = useState(null); // State to hold geolocation data

  const fetchIpAddress = async () => {
    try {
      const response = await axios.get("https://api.ipify.org?format=json");
      //   console.log(response);
      setIp(response.data.ip);
    } catch (error) {
      console.error("Error fetching IP address:", error.message);
    }
  };

  const getIpData = async () => {
    if (!ip) return;

    try {
      const response = await axios.get(`http://ip-api.com/json/${ip}`);
      console.log(response);
      setGeoData(response.data);
    } catch (error) {
      console.error("Error fetching IP data:", error.message);
    }
  };
  useEffect(() => {
    fetchIpAddress();
    if (ip) {
      getIpData();
    }
  }, [ip]);

  return (
    <div>
      <h1>Location</h1>
      IP address:{ip}
      <br></br>
      <h3>Ip Address Information</h3>
      Country:{geoData.country}
      Currency: OMR,
    </div>
  );
};

export default Location;
