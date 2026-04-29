import React from 'react'

function NextArrow(props) {
    const { className, style, onClick } = props;
    return (
      <div
        className={`${className}`}
        style={{
          ...style,
          display: "flex",
          justifyContent: "center",
          textAlign: "start",
          padding: "3.20px",
          background: "#777",
          borderRadius: "100%",
          border:'1px solid #999',
          height:'25px',
          width:'25px',
          fontSize:'30px',
          color:'red'
        }}
        onClick={onClick}
      />
    );
  }
export default NextArrow