const TimeBlock = ({ label, value }) => (
  <div style={styles.block}>
    <div style={styles.value}>{value}</div>
    <div style={styles.label}>{label}</div>
  </div>
);

const styles = {
  block: {
    backgroundColor: "#fffc",
    padding: "2px 4px",
    borderRadius: "3px",
    textAlign: "center",
    color: "#1b281d",
  },
  value: {
    fontSize: "14px",
    fontWeight: "700",
  },
  label: {
    fontSize: "8px",
    marginTop: "0px",
  },
};

export default TimeBlock;
