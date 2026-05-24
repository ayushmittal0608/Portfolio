import Portfolio from './Portfolio';
import Experience from './Experience';
import Projects from './Projects';
import Contact from './Contact';
import Data from './Data';

const DisplayPanel = ({ data }) => {
  if (!data) {
    return (
      <div className="placeholder w-full h-full flex flex-col items-center justify-center text-zinc-500 font-mono border border-dashed border-zinc-800 rounded-lg p-8">
        <div className="animate-pulse mb-2 text-emerald-500">Waiting for user's command...</div>
        <div className="text-xs text-zinc-600">Type 'ayush' inside the console to access portfolio data.</div>
      </div>
    );
  }

    let parsedData;

    try {
      parsedData = typeof data === "string" ? JSON.parse(data) : data;
    } catch (e) {
      parsedData = null;
    }

  return (
    <>
    {parsedData?.Type === 'Portfolio' &&
      <Portfolio data={data}/>
    }
    {parsedData?.Type === 'Experience' &&
      <Experience data={data}/>
    }
    {parsedData?.Type === 'Projects' &&
      <Projects data={data}/>
    }
    {parsedData?.Type === 'Contact' &&
      <Contact data={data}/>
    }
    {!parsedData?.Type &&
      <Data data={data}/>
    }
    </>
  );
};

export default DisplayPanel;