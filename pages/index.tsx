import React, { useState } from 'react';

export default function Playground() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioElements, setAudioElements] = useState({});

  const components = [
    { label: 'Vocals', src: '/audio/vocals.mp3' },
    { label: 'Drums', src: '/audio/drums.mp3' },
    { label: 'Bass', src: '/audio/bass.mp3' },
    { label: 'Synth', src: '/audio/synth.mp3' }
  ];

  const toggleAudio = async () => {
    if (!isPlaying) {
      const elements = {};
      for (const comp of components) {
        const audio = new Audio(comp.src);
        audio.loop = true;
        await audio.play();
        elements[comp.label] = audio;
      }
      setAudioElements(elements);
    } else {
      Object.values(audioElements).forEach(audio => audio.pause());
      setAudioElements({});
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="p-6 space-y-8">
      <div className="space-y-4">
        <h2 className="text-xl font-bold">Select Components</h2>
        <div className="grid grid-cols-2 gap-4">
          {components.map((comp) => (
            <div
              key={comp.label}
              className="p-4 border rounded-xl shadow hover:shadow-lg transition"
            >
              {comp.label}
            </div>
          ))}
        </div>
        <button
          onClick={toggleAudio}
          className="px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
        >
          {isPlaying ? 'Stop' : 'Play'} Remix
        </button>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Submit Your Remix</h2>
        <input type="file" accept="video/*,audio/*" className="block mb-2" />
        <textarea placeholder="Describe your remix..." className="w-full p-2 border rounded-xl" />
        <button className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700">
          Submit Remix
        </button>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Create a Cover</h2>
        <input type="file" accept="video/*,audio/*" className="block mb-2" />
        <textarea placeholder="Tell us about your cover..." className="w-full p-2 border rounded-xl" />
        <button className="px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700">
          Submit Cover
        </button>
      </div>
    </div>
  );
}
