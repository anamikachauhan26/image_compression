import React from 'react';

const EducationModule = () => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 max-w-4xl mx-auto my-8">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">How Image Compression Works (DCT)</h2>
      
      <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">1. Image as a Matrix</h3>
          <p>
            At its core, a digital image is just a grid (a matrix) of numbers, where each number represents the color intensity of a pixel. 
            When we zoom in closely, we see these tiny squares. To process this mathematically, computers divide the image into small blocks (usually 8x8 pixels).
          </p>
        </section>

        <section className="bg-indigo-50 p-6 rounded-lg my-4 border border-indigo-100">
          <h3 className="text-xl font-semibold text-indigo-900 mb-2">2. What is Frequency in Images?</h3>
          <p className="mb-4">
            In an image, <strong>frequency</strong> describes how quickly colors change as you move across the pixels:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong className="text-indigo-800">Low Frequency:</strong> Areas of smooth color, like a clear blue sky. Changes are slow and gradual. Our eyes are very sensitive to these.</li>
            <li><strong className="text-indigo-800">High Frequency:</strong> Areas with sharp edges or fine details, like the texture of sand or individual hairs. Changes are abrupt. Our eyes are less sensitive to fine, high-frequency details.</li>
          </ul>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">3. The Magic of DCT (Discrete Cosine Transform)</h3>
          <p className="mb-3">
            The Discrete Cosine Transform is a mathematical operation that converts our 8x8 block of pixels from the <em>Spatial Domain</em> (pixels) into the <em>Frequency Domain</em>.
            Instead of storing 64 individual pixel values, DCT represents the block as a sum of 64 different cosine waves of varying frequencies.
          </p>
          <p>
            The DCT neatly organizes these frequencies: low frequencies cluster in the top-left of the matrix, while high frequencies gather in the bottom-right.
          </p>
        </section>

        <section>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">4. Removing the Less Important Data (Quantization)</h3>
          <p className="mb-3">
            Once transformed, the core of JPEG compression happens. Knowing that human eyes don't easily notice missing high-frequency details, we divide the data by a <em>Quantization Matrix</em> and round it to whole numbers.
          </p>
          <p>
            This forcefully turns many high-frequency numbers into <strong>zeros</strong>. By dropping these high frequencies, the file size plummets, yet the structure and colors (low frequencies) remain intact.
            The lower you set the Quality slider, the more high-frequency data is thrown away!
          </p>
        </section>
      </div>
    </div>
  );
};

export default EducationModule;
