function About() {
  return (
    <div className="flex flex-col items-center justify-center flex-1 gap-4 px-4 py-8 text-center max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-gray-800">About</h1>
      <p className="text-gray-600">
        Generate random alphanumeric strings with a configurable length. Use the slider to
        pick a length between 4 and 32 characters, then copy the result to your clipboard.
      </p>
    </div>
  );
}

export default About;
