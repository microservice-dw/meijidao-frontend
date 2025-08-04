const Card = ({ title, titleSpan, desc, link }) => {
    return (
        <div className="hero-card p-5 w-96 max-w-full">
            <div className="p-7 text-center relative" >
                <h2 className="text-3xl text-center">
                    {title}
                    <span className="text-white">{titleSpan}</span>
                </h2>
                <img
                    className="mt-4 w-8/12 m-auto h-2 object-cover"
                    alt="design"
                />
                <p className="text-base text-white mb-7 text-center">{desc}</p>

                <a href={link}>Learn More</a>
            </div>
        </div>
    );
};

export default Card;
