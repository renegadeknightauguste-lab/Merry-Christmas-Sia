import './MessageSection.css'

const MessageSection = () => {
  return (
    <section className="message-section">
      <div className="message-container">
        <div className="message-card">
          <h2 className="message-title">Merry Christmas, Sia!</h2>
          <div className="message-content">
            <p className="message-text">
              This Christmas, I just wanted to do something special for you. I really want to thank God that I met you. The past few months have been very hard for me, and honestly, everything felt dark. It was like things just kept getting worse—until you came into my life.
            </p>
            <p className="message-text">
              At first, I really thought meeting you was just a random date. Just normal talks about work and life, nothing serious. But as we talked more—about life, about our families, and the things we have in common—I didn't notice it right away, but my feelings for you slowly grew.
            </p>
            <p className="message-text">
              I think I really felt it that night after I dropped you off and I was driving home. I couldn't stop thinking about you. You're not just pretty, but you also have a bright future ahead of you, and I want to be part of that. That's when it hit me. It felt like love at first sight, even if I only realized it later.
            </p>
            <p className="message-text">
              After that, I realized I needed to change. I wanted to believe again and trust again. I want to become a better person, and one of the things I started doing again is going to church.
            </p>
            <p className="message-text">
              I'm really looking forward to the future, and I hope it's something I get to share with you. I know everything happened so fast, but I want you to know that my feelings are real. I love you.
            </p>
            <p className="message-text signature">
              With all my love,<br />
              <span className="signature-name">Raph ❤️</span>
            </p>
            <p className="message-text ps">
              Note: I hope we can have a church date together.
            </p>
            <div className="song-player-container">
              <p className="song-title">Bibingka - Ben&Ben</p>
              <div className="youtube-player-wrapper">
                <iframe
                  className="youtube-player"
                  src="https://www.youtube.com/embed/AIRCTJREWKM"
                  title="Bibingka - Ben&Ben"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MessageSection
