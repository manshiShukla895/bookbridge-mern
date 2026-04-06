const dns = require("dns");
const mongoose = require("mongoose");

const DEFAULT_DNS_SERVERS = ["8.8.8.8", "1.1.1.1"];

const configureDns = () => {
  if (!process.env.MONGO_URI?.startsWith("mongodb+srv://")) {
    return;
  }

  const dnsServers = process.env.DNS_SERVERS
    ? process.env.DNS_SERVERS.split(",").map((server) => server.trim()).filter(Boolean)
    : DEFAULT_DNS_SERVERS;

  if (!dnsServers.length) {
    return;
  }

  dns.setServers(dnsServers);
};

const connectDB = async () => {
  configureDns();
  const conn = await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB Connected: ${conn.connection.host}`);
  return conn;
};

module.exports = connectDB;
