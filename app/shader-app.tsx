"use client";

import { Shader, Dither, LinearGradient, SineWave } from "shaders/react";

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Shader>
        <LinearGradient
          angle={180}
          //center={{ x: 0.5, y: 0.5 }}
          colorA="#7d5fe0"
          colorB="#ffffff"
          colorSpace="oklab"
          edges="stretch"
          end={{ x: 1, y: 0.5 }}
          //endColor="#0000ff"
          start={{ x: 0, y: 0.5 }}
          //startColor="#1aff00"
        />
        <Dither
          id="idmgijmh7s6y9u9f0ao"
          colorA="transparent"
          colorB="#ffffff"
          opacity={0}
          pixelSize={5}
          threshold={0.24}
          visible={false}
        >
          <SineWave
            amplitude={0.32}
            angle={309}
            color="#ffffff"
            frequency={1.1}
            position={{ x: 0.5, y: 0.5 }}
            softness={0.79}
            speed={1}
            thickness={0.81}
          />
        </Dither>
        <LinearGradient
          angle={0}
          //center={{ x: 0.5, y: 0.5 }}
          colorA="#7d5fe0"
          colorB="#ffffff"
          colorSpace="linear"
          edges="stretch"
          end={{ x: 1, y: 0.5 }}
          //endColor="#0000ff"
          maskSource="idmgijmh7s6y9u9f0ao"
          start={{ x: 0, y: 0.5 }}
          //startColor="#1aff00"
        />
      </Shader>
    </div>
  );
}
