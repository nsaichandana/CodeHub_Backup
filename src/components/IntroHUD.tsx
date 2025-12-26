import React from 'react';
import './IntroHUD.css';

const IntroHUD: React.FC = () => {
  return (
    <div className="intro-wrapper">
      <div className="target top left"></div>
      <div className="target top right"></div>
      <div className="target bottom left"></div>
      <div className="target bottom right"></div>

      <div className="hud">
        <div className="orange">
          <div className="notches">
            <div className="notch notch1"></div>
            <div className="notch notch2"></div>
            <div className="notch notch3"></div>
            <div className="notch notch4"></div>
            <div className="notch notch5"></div>
            <div className="notch notch6"></div>
            <div className="notch notch7"></div>
            <div className="notch notch8"></div>
            <div className="notch notch9"></div>
            <div className="notch notch10"></div>
            <div className="notch notch11"></div>
            <div className="notch notch12"></div>
          </div>
          <div className="circle outer1"></div>
          <div className="circle outer2"></div>
          <div className="circle outer3"></div>
          <div className="circle inner1"></div>
          <div className="circle inner2"></div>
          <div className="topnotches">
            <div className="notch notch1"></div>
            <div className="notch notch2"></div>
            <div className="notch notch3"></div>
            <div className="notch notch4"></div>
            <div className="notch notch5"></div>
            <div className="notch notch6"></div>
            <div className="notch notch7"></div>
            <div className="notch notch8"></div>
            <div className="notch notch9"></div>
            <div className="notch notch10"></div>
            <div className="notch notch11"></div>
            <div className="notch notch12"></div>
          </div>
          <div className="bottomnotches">
            <div className="notch notch1"></div>
            <div className="notch notch2"></div>
            <div className="notch notch3"></div>
            <div className="notch notch4"></div>
            <div className="notch notch5"></div>
            <div className="notch notch6"></div>
            <div className="notch notch7"></div>
            <div className="notch notch8"></div>
            <div className="notch notch9"></div>
            <div className="notch notch10"></div>
            <div className="notch notch11"></div>
            <div className="notch notch12"></div>
          </div>
          <div className="circle inner3"></div>
          <div className="center">
            <div className="top left"></div>
            <div className="top right"></div>
            <div className="bottom left"></div>
            <div className="bottom right"></div>
          </div>
        </div>
        <div className="blue">
          <div className="circle inner1"></div>
          <div className="notches">
            <div className="notch notch1"></div>
            <div className="notch notch2"></div>
            <div className="notch notch3"></div>
            <div className="notch notch4"></div>
            <div className="notch notch5"></div>
            <div className="notch notch6"></div>
            <div className="notch notch7"></div>
            <div className="notch notch8"></div>
            <div className="notch notch9"></div>
            <div className="notch notch10"></div>
            <div className="notch notch11"></div>
            <div className="notch notch12"></div>
          </div>
          <div className="circle inner2"></div>
        </div>
        <div className="callout hook top-left">
          <div className="title">Welcome To</div>
        </div>
        <div className="callout hook top-right">
          <div className="title">The Galaxy Abyss</div>
        </div>
        <div className="callout hook bottom-left">
          <div className="title">Of CodeHub</div>
        </div>
        <div className="callout hook bottom-right">
          <div className="title">Embark on a Journey</div>
        </div>
      </div>
    </div>
  );
};

export default IntroHUD;
