import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

function ForumPage() {
  const { procedureId } = useParams();
  const navigate = useNavigate();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [userName, setUserName] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Procedure data
  const procedures = [
    {
      id: 0,
      title: 'Total Knee Replacement',
      description: 'Recovery typically takes three to six months. Physical therapy begins within one to two days after surgery, focusing on regaining knee range of motion and walking ability. Swelling and stiffness are common for the first few weeks. Strength and endurance training progress gradually, with most patients walking unassisted by six weeks and achieving near-full function by three months.'
    },
    {
      id: 1,
      title: 'Partial Knee Replacement',
      description: 'Rehabilitation is similar to total knee replacement but generally faster due to less tissue disruption. Weight-bearing often begins immediately. Physical therapy emphasizes swelling control, range of motion, and quadriceps strengthening. Full recovery usually occurs in eight to twelve weeks.'
    },
    {
      id: 2,
      title: 'ACL Reconstruction',
      description: 'Recovery requires six to twelve months. The early phase focuses on reducing swelling and restoring knee extension. The mid-phase builds quadriceps and hamstring strength and improves balance. The final phase restores agility and sport-specific movements before returning to activity.'
    },
    {
      id: 3,
      title: 'Meniscus Repair',
      description: 'Because the meniscus must heal, weight-bearing and knee bending are often limited for four to six weeks. Physical therapy begins with gentle range-of-motion work, followed by progressive strengthening. Full recovery can take three to six months.'
    },
    {
      id: 4,
      title: 'Patellar Realignment',
      description: 'This procedure corrects kneecap tracking. Recovery involves gradual strengthening of the quadriceps and hip muscles to stabilize the patella. Full activity often resumes around four to six months.'
    },
    {
      id: 5,
      title: 'Knee Arthroscopy',
      description: 'Minor arthroscopic procedures may require only a few weeks of recovery, while more complex cartilage work can take several months. Physical therapy helps restore motion, reduce swelling, and prevent stiffness.'
    },
    {
      id: 6,
      title: 'Total Hip Replacement',
      description: 'Rehabilitation begins within a day or two after surgery. Early walking and exercises prevent stiffness and blood clots. Physical therapy focuses on gait retraining, strengthening the hip and leg muscles, and restoring normal mobility. Recovery generally takes three to six months.'
    },
    {
      id: 7,
      title: 'Hip Resurfacing',
      description: 'Recovery is similar to total hip replacement but may progress slightly faster because more bone is preserved. Weight-bearing starts early, and physical therapy focuses on mobility, strength, and balance. Full recovery takes around three to five months.'
    },
    {
      id: 8,
      title: 'Hip Labral Repair',
      description: 'Initial recovery restricts hip flexion and rotation for the first few weeks. Physical therapy focuses on gentle range of motion, followed by hip stability and strength training. Full recovery often takes four to six months.'
    },
    {
      id: 9,
      title: 'Femoroacetabular Impingement Surgery',
      description: 'Early rehabilitation controls pain and swelling, followed by gradual hip mobility exercises. Later stages emphasize strengthening the core and hip stabilizers. Most patients recover functional movement within four to six months.'
    },
    {
      id: 10,
      title: 'Hip Fracture Fixation',
      description: 'Recovery depends on age and bone health. Weight-bearing typically begins gradually under supervision. Physical therapy focuses on restoring strength, balance, and walking ability. Recovery can take three to six months, sometimes longer for elderly patients.'
    },
    {
      id: 11,
      title: 'Rotator Cuff Repair',
      description: 'The arm is immobilized in a sling for four to six weeks while passive motion begins under guidance. Active movement and strengthening follow. Full recovery can take six to twelve months.'
    },
    {
      id: 12,
      title: 'Total Shoulder Replacement',
      description: 'Initial therapy emphasizes gentle assisted movement to prevent stiffness. Strengthening begins after four to six weeks. Full recovery generally occurs in four to six months, though some motion loss can persist.'
    },
    {
      id: 13,
      title: 'Reverse Shoulder Replacement',
      description: 'Physical therapy retrains the deltoid muscle to substitute for a deficient rotator cuff. Early movement is cautious, with gradual strengthening and functional retraining. Recovery takes six to twelve months.'
    },
    {
      id: 14,
      title: 'Shoulder Labrum Repair',
      description: 'The shoulder is protected in a sling for several weeks. Physical therapy progresses from passive to active range of motion, then strength and stability training. Full recovery typically takes four to six months.'
    },
    {
      id: 15,
      title: 'Shoulder Decompression',
      description: 'This surgery removes bone or tissue causing impingement. Physical therapy starts soon after to restore motion and prevent stiffness. Strength and posture work follow. Recovery usually takes two to three months.'
    },
    {
      id: 16,
      title: 'Tennis Elbow Release',
      description: 'Early rehabilitation focuses on gentle stretching and gradual loading of the forearm muscles. Strengthening and functional activities begin after several weeks. Full recovery can take three to six months.'
    },
    {
      id: 17,
      title: 'Ulnar Nerve Transposition',
      description: 'Rehabilitation involves protecting the nerve while restoring elbow motion. Nerve gliding and strength exercises start gradually. Full recovery may take four to six months.'
    },
    {
      id: 18,
      title: 'Distal Radius Fracture Fixation',
      description: 'Physical therapy begins after cast or splint removal, focusing on restoring wrist motion, grip strength, and function. Recovery typically takes two to three months, with lingering stiffness possible for up to a year.'
    },
    {
      id: 19,
      title: 'Wrist Fusion',
      description: 'Because movement is permanently limited, physical therapy focuses on strengthening surrounding joints and adapting daily activities. Recovery takes several months for full healing and functional adjustment.'
    },
    {
      id: 20,
      title: 'Ankle Ligament Reconstruction',
      description: 'Weight-bearing is usually restricted for two to four weeks. Physical therapy begins with range of motion and progresses to balance and proprioceptive training. Return to sports may take four to six months.'
    },
    {
      id: 21,
      title: 'Achilles Tendon Repair',
      description: 'The ankle is immobilized initially, followed by gradual weight-bearing and motion. Strengthening begins after six weeks, and running or jumping is delayed until at least four to six months. Full recovery may take up to a year.'
    },
    {
      id: 22,
      title: 'Ankle Arthroscopy',
      description: 'Recovery varies by procedure type. Physical therapy begins within days to restore mobility and reduce swelling. Strength and stability training follow, with full recovery in six to twelve weeks.'
    },
    {
      id: 23,
      title: 'Total Ankle Replacement',
      description: 'Rehabilitation starts with gentle motion and partial weight-bearing. Physical therapy works to restore balance and gait. Full recovery often takes six to nine months, with continued improvement for up to a year.'
    }
  ];

  const procedure = procedures.find(p => p.id === parseInt(procedureId));

  // Load comments from localStorage
  useEffect(() => {
    const savedComments = localStorage.getItem(`forum-${procedureId}`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      setComments([]); // Clear comments if none exist for this forum
    }
  }, [procedureId]);

  // Save comments to localStorage
  const saveComment = () => {
    if (!newComment.trim() || !userName.trim()) {
      alert('Please enter both your name and a comment');
      return;
    }

    const comment = {
      id: Date.now(),
      userName,
      text: newComment,
      timestamp: new Date().toLocaleString()
    };

    const updatedComments = [...comments, comment];
    setComments(updatedComments);
    localStorage.setItem(`forum-${procedureId}`, JSON.stringify(updatedComments));
    setNewComment('');
  };

  if (!procedure) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Forum Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-8">
      {/* More Help Dropdown - Fixed on left side */}
      <div className="fixed top-24 left-4 z-50">
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="bg-white/90 backdrop-blur-sm text-gray-800 font-semibold px-4 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 border-2 border-purple-100 hover:border-purple-300 flex items-center gap-2"
          >
            More Help
            <span className={`transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`}>
              ▼
            </span>
          </button>

          {/* Dropdown menu */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-white/95 backdrop-blur-sm rounded-lg shadow-2xl border-2 border-purple-100 max-h-96 overflow-y-auto">
              <div className="p-2">
                {procedures.map((proc) => (
                  <Link
                    key={proc.id}
                    to={`/forum/${proc.id}`}
                    className={`block px-4 py-2 rounded hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-colors duration-200 ${
                      parseInt(procedureId) === proc.id ? 'bg-purple-100 font-semibold' : 'text-gray-700'
                    }`}
                    onClick={() => setDropdownOpen(false)}
                  >
                    {proc.id + 1}. {proc.title}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="mb-6 text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
        >
          ← Back to Home
        </button>

        {/* Forum header */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 mb-8 border-2 border-purple-100">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            {procedure.title} - Forum
          </h1>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Description:</h2>
            <p className="text-gray-700 leading-relaxed">{procedure.description}</p>
          </div>
        </div>

        {/* Comment form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 border-2 border-purple-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Leave a Comment</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Comment
              </label>
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your experience or ask a question..."
                rows="4"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
              />
            </div>
            <button
              onClick={saveComment}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
            >
              Post Comment
            </button>
          </div>
        </div>

        {/* Comments list */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 border-2 border-purple-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Comments ({comments.length})
          </h2>
          {comments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">
              No comments yet. Be the first to share your experience!
            </p>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="bg-gray-50 rounded-lg p-4 border-l-4 border-purple-500"
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-semibold text-gray-800">{comment.userName}</span>
                    <span className="text-sm text-gray-500">{comment.timestamp}</span>
                  </div>
                  <p className="text-gray-700">{comment.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForumPage;
