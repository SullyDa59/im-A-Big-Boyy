import { useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingScreen from './LoadingScreen';
import LoginBar from './LoginBar';

function App() {
  // State to control loading screen visibility
  const [isLoading, setIsLoading] = useState(true);
  // State to track which cards are expanded
  const [expandedCards, setExpandedCards] = useState({});

  // Toggle dropdown for a specific card
  const toggleCard = (index) => {
    console.log('Toggling card:', index, 'Current state:', expandedCards);
    setExpandedCards(prev => {
      const newState = {
        ...prev,
        [index]: !prev[index]
      };
      console.log('New state:', newState);
      return newState;
    });
  };

  // Surgical procedures with recovery information
  const procedures = [
    {
      title: 'Total Knee Replacement',
      recovery: 'Recovery typically takes three to six months. Physical therapy begins within one to two days after surgery, focusing on regaining knee range of motion and walking ability. Swelling and stiffness are common for the first few weeks. Strength and endurance training progress gradually, with most patients walking unassisted by six weeks and achieving near-full function by three months.'
    },
    {
      title: 'Partial Knee Replacement',
      recovery: 'Rehabilitation is similar to total knee replacement but generally faster due to less tissue disruption. Weight-bearing often begins immediately. Physical therapy emphasizes swelling control, range of motion, and quadriceps strengthening. Full recovery usually occurs in eight to twelve weeks.'
    },
    {
      title: 'ACL Reconstruction',
      recovery: 'Recovery requires six to twelve months. The early phase focuses on reducing swelling and restoring knee extension. The mid-phase builds quadriceps and hamstring strength and improves balance. The final phase restores agility and sport-specific movements before returning to activity.'
    },
    {
      title: 'Meniscus Repair',
      recovery: 'Because the meniscus must heal, weight-bearing and knee bending are often limited for four to six weeks. Physical therapy begins with gentle range-of-motion work, followed by progressive strengthening. Full recovery can take three to six months.'
    },
    {
      title: 'Patellar Realignment',
      recovery: 'This procedure corrects kneecap tracking. Recovery involves gradual strengthening of the quadriceps and hip muscles to stabilize the patella. Full activity often resumes around four to six months.'
    },
    {
      title: 'Knee Arthroscopy',
      recovery: 'Minor arthroscopic procedures may require only a few weeks of recovery, while more complex cartilage work can take several months. Physical therapy helps restore motion, reduce swelling, and prevent stiffness.'
    },
    {
      title: 'Total Hip Replacement',
      recovery: 'Rehabilitation begins within a day or two after surgery. Early walking and exercises prevent stiffness and blood clots. Physical therapy focuses on gait retraining, strengthening the hip and leg muscles, and restoring normal mobility. Recovery generally takes three to six months.'
    },
    {
      title: 'Hip Resurfacing',
      recovery: 'Recovery is similar to total hip replacement but may progress slightly faster because more bone is preserved. Weight-bearing starts early, and physical therapy focuses on mobility, strength, and balance. Full recovery takes around three to five months.'
    },
    {
      title: 'Hip Labral Repair',
      recovery: 'Initial recovery restricts hip flexion and rotation for the first few weeks. Physical therapy focuses on gentle range of motion, followed by hip stability and strength training. Full recovery often takes four to six months.'
    },
    {
      title: 'Femoroacetabular Impingement Surgery',
      recovery: 'Early rehabilitation controls pain and swelling, followed by gradual hip mobility exercises. Later stages emphasize strengthening the core and hip stabilizers. Most patients recover functional movement within four to six months.'
    },
    {
      title: 'Hip Fracture Fixation',
      recovery: 'Recovery depends on age and bone health. Weight-bearing typically begins gradually under supervision. Physical therapy focuses on restoring strength, balance, and walking ability. Recovery can take three to six months, sometimes longer for elderly patients.'
    },
    {
      title: 'Rotator Cuff Repair',
      recovery: 'The arm is immobilized in a sling for four to six weeks while passive motion begins under guidance. Active movement and strengthening follow. Full recovery can take six to twelve months.'
    },
    {
      title: 'Total Shoulder Replacement',
      recovery: 'Initial therapy emphasizes gentle assisted movement to prevent stiffness. Strengthening begins after four to six weeks. Full recovery generally occurs in four to six months, though some motion loss can persist.'
    },
    {
      title: 'Reverse Shoulder Replacement',
      recovery: 'Physical therapy retrains the deltoid muscle to substitute for a deficient rotator cuff. Early movement is cautious, with gradual strengthening and functional retraining. Recovery takes six to twelve months.'
    },
    {
      title: 'Shoulder Labrum Repair',
      recovery: 'The shoulder is protected in a sling for several weeks. Physical therapy progresses from passive to active range of motion, then strength and stability training. Full recovery typically takes four to six months.'
    },
    {
      title: 'Shoulder Decompression',
      recovery: 'This surgery removes bone or tissue causing impingement. Physical therapy starts soon after to restore motion and prevent stiffness. Strength and posture work follow. Recovery usually takes two to three months.'
    },
    {
      title: 'Tennis Elbow Release',
      recovery: 'Early rehabilitation focuses on gentle stretching and gradual loading of the forearm muscles. Strengthening and functional activities begin after several weeks. Full recovery can take three to six months.'
    },
    {
      title: 'Ulnar Nerve Transposition',
      recovery: 'Rehabilitation involves protecting the nerve while restoring elbow motion. Nerve gliding and strength exercises start gradually. Full recovery may take four to six months.'
    },
    {
      title: 'Distal Radius Fracture Fixation',
      recovery: 'Physical therapy begins after cast or splint removal, focusing on restoring wrist motion, grip strength, and function. Recovery typically takes two to three months, with lingering stiffness possible for up to a year.'
    },
    {
      title: 'Wrist Fusion',
      recovery: 'Because movement is permanently limited, physical therapy focuses on strengthening surrounding joints and adapting daily activities. Recovery takes several months for full healing and functional adjustment.'
    },
    {
      title: 'Ankle Ligament Reconstruction',
      recovery: 'Weight-bearing is usually restricted for two to four weeks. Physical therapy begins with range of motion and progresses to balance and proprioceptive training. Return to sports may take four to six months.'
    },
    {
      title: 'Achilles Tendon Repair',
      recovery: 'The ankle is immobilized initially, followed by gradual weight-bearing and motion. Strengthening begins after six weeks, and running or jumping is delayed until at least four to six months. Full recovery may take up to a year.'
    },
    {
      title: 'Ankle Arthroscopy',
      recovery: 'Recovery varies by procedure type. Physical therapy begins within days to restore mobility and reduce swelling. Strength and stability training follow, with full recovery in six to twelve weeks.'
    },
    {
      title: 'Total Ankle Replacement',
      recovery: 'Rehabilitation starts with gentle motion and partial weight-bearing. Physical therapy works to restore balance and gait. Full recovery often takes six to nine months, with continued improvement for up to a year.'
    }
  ];

  // Create cards with procedure titles and expandable recovery info
  const createCards = () => {
    return procedures.map((procedure, index) => {
      const isExpanded = expandedCards[index] || false;

      return (
        <div
          key={`procedure-${index}-${procedure.title}`}
          className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl border-2 border-purple-100 self-start"
        >
          {/* Clickable card header with title and dropdown icon */}
          <div
            className="flex justify-between items-center p-6 min-h-[100px] cursor-pointer select-none transition-all duration-200 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50"
            onClick={(e) => {
              e.stopPropagation();
              toggleCard(index);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleCard(index);
              }
            }}
          >
            <h3 className="text-gray-800 text-xl font-semibold flex-1 m-0 bg-gradient-to-r from-gray-800 to-purple-800 bg-clip-text">
              {index + 1}. {procedure.title}
            </h3>
            <span
              className={`text-purple-600 text-lg ml-4 transition-transform duration-300 font-bold ${
                isExpanded ? 'rotate-180' : ''
              }`}
            >
              ▼
            </span>
          </div>

          {/* Expandable recovery information section */}
          <div
            className={`transition-all duration-300 overflow-hidden ${
              isExpanded ? 'max-h-[600px] px-6 pb-6' : 'max-h-0 px-6'
            }`}
          >
            <p className="text-gray-600 leading-relaxed m-0 mb-4">
              {procedure.recovery}
            </p>

            {/* Forum link inside dropdown */}
            <div className="mt-4 pt-4 border-t-2 border-purple-100">
              <Link
                to={`/forum/${index}`}
                className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {procedure.title} Forum →
              </Link>
            </div>
          </div>
        </div>
      );
    });
  };

  return (
    <>
      {/* Show loading screen until fade completes */}
      {isLoading && <LoadingScreen onLoadComplete={() => setIsLoading(false)} />}

      {/* Login bar in top right corner */}
      <LoginBar />

      {/* Main app container with fade-in animation and gradient background */}
      <div className={`min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 transition-opacity duration-500 ${!isLoading ? 'opacity-100' : 'opacity-0'}`}>

        {/* Main content area with placeholder cards */}
        <main className="max-w-[1200px] mx-auto px-8 py-8">
          <section className="text-center py-16 px-4 mb-8">
            <h1 className="text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-6 animate-pulse">
              you are fucked
            </h1>
            <p className="text-xl text-gray-700 max-w-2xl mx-auto font-medium">
              Explore surgical procedures and recovery information
            </p>
          </section>

          <section className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-x-6 gap-y-16 mb-12">
            {createCards()}
          </section>
        </main>

        {/* Footer with resource links */}
        <footer className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 text-white px-8 py-16 mt-12 shadow-2xl">
          <div className="max-w-[1200px] mx-auto">
            <h2 className="mb-8 text-2xl font-bold text-center text-purple-200">
              Additional Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
              <a
                href="https://community.patient.info/t/physio-exercises/397531"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                1. Physio Exercises – Bones, Joints and Muscles
              </a>
              <a
                href="https://www.cyberpt.com/ptforum/forum_posts.asp?TID=219&title=leg-strengthening-and-walking-exercises"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                2. Leg Strengthening and Walking Exercises
              </a>
              <a
                href="https://bonesmart.org/forum/threads/assigned-pt-exercises-and-sharp-pain-%E2%80%93-told-to-just-work-through-it%E2%80%A6%E2%80%A6.58633/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                3. TKR – Assigned PT Exercises and Sharp Pain
              </a>
              <a
                href="https://www.webpt.com/blog/physical-therapy-online-forums"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                4. Physical Therapy Online Forums
              </a>
              <a
                href="https://www.reddit.com/r/physicaltherapy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                5. r/PhysicalTherapy
              </a>
              <a
                href="https://forum.chronofhorse.com/t/pt-versus-at-home-exercises/772538"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                6. Physical Therapy vs At-Home Exercises
              </a>
              <a
                href="https://forums.spondylitis.org/ubbthreads.php?Board=1&main=20462&type=thread&ubb=printthread"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                7. Safe Exercise Program
              </a>
              <a
                href="https://forum.videofitness.com/forum/video-fitness-reader-forum/general-discussion/130179-people-who-won-t-do-their-home-pt-exercises"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                8. People Who Won't Do Their Home PT Exercises
              </a>
              <a
                href="https://www.myositis.org/myositis-library/live-discussions/discussion/exercise-for-myositis/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                9. Exercise for Myositis
              </a>
              <a
                href="https://mackareyphysicaltherapy.com/forum/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 hover:text-blue-200 transition-colors duration-200 hover:underline"
              >
                10. Health & Exercise Forum
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default App;
