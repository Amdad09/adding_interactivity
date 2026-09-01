import Button from "./Button";

function PlayButton({movieName}) {
    const handlePlay = () => {
        console.log(`Playing ${movieName}`);
    };
    return (
        <div>
            <Button onSmash={handlePlay}>Play </Button>
        </div>
    );
}

function UploadButton() {
    return (
        <Button onSmash={()=> console.log('Uploading!')}>Upload Image</Button>
    )
}

const Toolbar = () => {
  return (
    <div>
          <PlayButton movieName={'Nater Guru'} />
          <UploadButton />
    </div>
  );
};

export default Toolbar;