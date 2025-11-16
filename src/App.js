import React, { useState, useEffect } from 'react';
import { Heart, Upload, CheckCircle, AlertCircle, DollarSign, Eye, Shield, TrendingUp, User, FileText, Clock, Award } from 'lucide-react';

const KindFundPrototype = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeView, setActiveView] = useState('home');
  const [campaigns, setCampaigns] = useState([]);
  const [donations, setDonations] = useState([]);
  const [pendingVerifications, setPendingVerifications] = useState([]);
  
  useEffect(() => {
    const sampleCampaigns = [
      {
        id: 'camp1',
        beneficiaryId: 'user2',
        beneficiaryName: 'Sarah Johnson',
        title: 'Medical Emergency - Heart Surgery',
        description: 'I need urgent help for my mothers heart surgery. She has been diagnosed with a critical heart condition and needs immediate treatment.',
        goalAmount: 50000,
        currentAmount: 32500,
        status: 'verified',
        category: 'Medical',
        documents: ['id_proof.pdf', 'medical_report.pdf'],
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400',
        createdAt: new Date('2024-11-10'),
        verifiedAt: new Date('2024-11-11'),
        updates: [
          { date: new Date('2024-11-12'), text: 'Surgery scheduled for next week. Thank you for your support!' },
          { date: new Date('2024-11-14'), text: 'Received initial consultation. Doctors are optimistic.' }
        ]
      },
      {
        id: 'camp2',
        beneficiaryId: 'user3',
        beneficiaryName: 'Rajesh Kumar',
        title: 'Education Fund for Underprivileged Children',
        description: 'Help us provide quality education to 50 children from low-income families in rural areas.',
        goalAmount: 30000,
        currentAmount: 18000,
        status: 'verified',
        category: 'Education',
        documents: ['ngo_registration.pdf', 'project_proposal.pdf'],
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400',
        createdAt: new Date('2024-11-08'),
        verifiedAt: new Date('2024-11-09'),
        updates: [
          { date: new Date('2024-11-13'), text: 'Purchased books and supplies for 20 children so far!' }
        ]
      },
      {
        id: 'camp3',
        beneficiaryId: 'user4',
        beneficiaryName: 'Priya Sharma',
        title: 'Disaster Relief - Flood Victims',
        description: 'Supporting families affected by recent floods. Providing food, shelter, and basic necessities.',
        goalAmount: 75000,
        currentAmount: 45000,
        status: 'verified',
        category: 'Emergency',
        documents: ['disaster_certificate.pdf', 'beneficiary_list.pdf'],
        image: 'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=400',
        createdAt: new Date('2024-11-05'),
        verifiedAt: new Date('2024-11-06'),
        updates: [
          { date: new Date('2024-11-15'), text: 'Distributed relief materials to 30 families today.' }
        ]
      }
    ];
    
    setCampaigns(sampleCampaigns);
    
    const sampleDonations = [
      { id: 'd1', campaignId: 'camp1', donorName: 'Anonymous', amount: 5000, date: new Date('2024-11-12'), receipt: 'R001' },
      { id: 'd2', campaignId: 'camp1', donorName: 'John Doe', amount: 2500, date: new Date('2024-11-13'), receipt: 'R002' },
      { id: 'd3', campaignId: 'camp2', donorName: 'Anonymous', amount: 3000, date: new Date('2024-11-14'), receipt: 'R003' }
    ];
    
    setDonations(sampleDonations);
  }, []);

  const login = (role, name) => {
    setCurrentUser({ role, name, id: `user_${role}_${Date.now()}` });
    if (role === 'donor') setActiveView('campaigns');
    if (role === 'beneficiary') setActiveView('my-campaigns');
    if (role === 'admin') setActiveView('admin');
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveView('home');
  };

  const createCampaign = (campaignData) => {
    const newCampaign = {
      id: `camp${campaigns.length + 1}`,
      beneficiaryId: currentUser.id,
      beneficiaryName: currentUser.name,
      ...campaignData,
      currentAmount: 0,
      status: 'pending',
      createdAt: new Date(),
      updates: []
    };
    setCampaigns([...campaigns, newCampaign]);
    setPendingVerifications([...pendingVerifications, newCampaign]);
    alert('Campaign submitted for verification!');
    setActiveView('my-campaigns');
  };

  const makeDonation = (campaignId, amount, anonymous) => {
    const donation = {
      id: `d${donations.length + 1}`,
      campaignId,
      donorName: anonymous ? 'Anonymous' : currentUser.name,
      amount: parseFloat(amount),
      date: new Date(),
      receipt: `R${String(donations.length + 1).padStart(3, '0')}`
    };
    
    setDonations([...donations, donation]);
    
    setCampaigns(campaigns.map(c => 
      c.id === campaignId 
        ? { ...c, currentAmount: c.currentAmount + donation.amount }
        : c
    ));
    
    alert(`Donation successful! Receipt: ${donation.receipt}`);
  };

  const verifyCampaign = (campaignId) => {
    setCampaigns(campaigns.map(c => 
      c.id === campaignId 
        ? { ...c, status: 'verified', verifiedAt: new Date() }
        : c
    ));
    setPendingVerifications(pendingVerifications.filter(c => c.id !== campaignId));
    alert('Campaign verified successfully!');
  };

  const rejectCampaign = (campaignId) => {
    setCampaigns(campaigns.map(c => 
      c.id === campaignId 
        ? { ...c, status: 'rejected' }
        : c
    ));
    setPendingVerifications(pendingVerifications.filter(c => c.id !== campaignId));
    alert('Campaign rejected.');
  };

  const HomeView = () => (
    <div className="text-center py-12">
      <div className="mb-8">
        <Heart className="w-20 h-20 text-red-500 mx-auto mb-4" />
        <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to KindFund</h1>
        <p className="text-xl text-gray-600 mb-8">Transparent crowdfunding for verified causes</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
        <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-100">
          <Shield className="w-12 h-12 text-blue-600 mx-auto mb-3" />
          <h3 className="font-bold text-lg mb-2">100% Verified</h3>
          <p className="text-gray-600 text-sm">All campaigns verified by our admin team</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-green-100">
          <Eye className="w-12 h-12 text-green-600 mx-auto mb-3" />
          <h3 className="font-bold text-lg mb-2">Full Transparency</h3>
          <p className="text-gray-600 text-sm">Track every donation and fund usage</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-purple-100">
          <TrendingUp className="w-12 h-12 text-purple-600 mx-auto mb-3" />
          <h3 className="font-bold text-lg mb-2">Real-time Updates</h3>
          <p className="text-gray-600 text-sm">Get instant notifications on progress</p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Choose Your Role</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => login('donor', 'John Donor')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transform hover:scale-105 transition-all"
          >
            Login as Donor
          </button>
          <button
            onClick={() => login('beneficiary', 'Sarah Beneficiary')}
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transform hover:scale-105 transition-all"
          >
            Login as Beneficiary
          </button>
          <button
            onClick={() => login('admin', 'Admin User')}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg transform hover:scale-105 transition-all"
          >
            Login as Admin
          </button>
        </div>
      </div>

      <div className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-2xl max-w-3xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Platform Statistics</h3>
        <div className="grid grid-cols-3 gap-6">
          <div>
            <div className="text-4xl font-bold text-blue-600">{campaigns.filter(c => c.status === 'verified').length}</div>
            <div className="text-gray-600">Active Campaigns</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-green-600">₹{campaigns.reduce((sum, c) => sum + c.currentAmount, 0).toLocaleString()}</div>
            <div className="text-gray-600">Total Raised</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-purple-600">{donations.length}</div>
            <div className="text-gray-600">Total Donations</div>
          </div>
        </div>
      </div>
    </div>
  );

  const CampaignsView = () => {
    const [selectedCampaign, setSelectedCampaign] = useState(null);
    const [donationAmount, setDonationAmount] = useState('');
    const [anonymous, setAnonymous] = useState(false);

    const verifiedCampaigns = campaigns.filter(c => c.status === 'verified');

    if (selectedCampaign) {
      const campaign = verifiedCampaigns.find(c => c.id === selectedCampaign);
      const campaignDonations = donations.filter(d => d.campaignId === selectedCampaign);
      const progress = (campaign.currentAmount / campaign.goalAmount) * 100;

      return (
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setSelectedCampaign(null)}
            className="mb-4 text-blue-600 hover:text-blue-800 font-semibold"
          >
            ← Back to Campaigns
          </button>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <img src={campaign.image} alt={campaign.title} className="w-full h-64 object-cover" />
            
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-semibold">
                  {campaign.category}
                </span>
                <span className="flex items-center text-green-600 font-semibold">
                  <CheckCircle className="w-5 h-5 mr-1" />
                  Verified
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-800 mb-2">{campaign.title}</h1>
              <p className="text-gray-600 mb-2">by {campaign.beneficiaryName}</p>
              <p className="text-gray-700 mb-6">{campaign.description}</p>

              <div className="bg-gray-100 rounded-xl p-6 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl font-bold text-gray-800">₹{campaign.currentAmount.toLocaleString()}</span>
                  <span className="text-gray-600">raised of ₹{campaign.goalAmount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-3 mb-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                  />
                </div>
                <div className="text-sm text-gray-600">{progress.toFixed(1)}% funded</div>
              </div>

              {currentUser && currentUser.role === 'donor' && (
                <div className="bg-blue-50 rounded-xl p-6 mb-6">
                  <h3 className="font-bold text-lg mb-4">Make a Donation</h3>
                  <div className="flex gap-4 mb-4">
                    <input
                      type="number"
                      placeholder="Amount (₹)"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                  <label className="flex items-center mb-4 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={anonymous}
                      onChange={(e) => setAnonymous(e.target.checked)}
                      className="mr-2 w-4 h-4"
                    />
                    <span className="text-gray-700">Donate anonymously</span>
                  </label>
                  <button
                    onClick={() => {
                      if (donationAmount && parseFloat(donationAmount) > 0) {
                        makeDonation(selectedCampaign, donationAmount, anonymous);
                        setDonationAmount('');
                        setAnonymous(false);
                      }
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
                  >
                    Donate Now
                  </button>
                </div>
              )}

              <div className="border-t pt-6">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-gray-600" />
                  Recent Updates
                </h3>
                {campaign.updates.length > 0 ? (
                  <div className="space-y-4">
                    {campaign.updates.map((update, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-500 mb-1">
                          {update.date.toLocaleDateString()}
                        </div>
                        <div className="text-gray-700">{update.text}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No updates yet</p>
                )}
              </div>

              <div className="border-t pt-6 mt-6">
                <h3 className="font-bold text-lg mb-4 flex items-center">
                  <Heart className="w-5 h-5 mr-2 text-red-500" />
                  Recent Donors ({campaignDonations.length})
                </h3>
                <div className="space-y-2">
                  {campaignDonations.slice(-5).reverse().map((donation) => (
                    <div key={donation.id} className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                      <span className="font-semibold text-gray-700">{donation.donorName}</span>
                      <span className="text-green-600 font-bold">₹{donation.amount.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Active Campaigns</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {verifiedCampaigns.map((campaign) => {
            const progress = (campaign.currentAmount / campaign.goalAmount) * 100;
            return (
              <div
                key={campaign.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105"
                onClick={() => setSelectedCampaign(campaign.id)}
              >
                <img src={campaign.image} alt={campaign.title} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-semibold">
                      {campaign.category}
                    </span>
                    <span className="flex items-center text-green-600 text-sm">
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Verified
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-gray-800 mb-2 line-clamp-2">{campaign.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">{campaign.description}</p>
                  
                  <div className="mb-3">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-bold text-gray-800">₹{campaign.currentAmount.toLocaleString()}</span>
                      <span className="text-gray-600">of ₹{campaign.goalAmount.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                  </div>
                  
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold text-sm">
                    View & Donate
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const CreateCampaignView = () => {
    const [formData, setFormData] = useState({
      title: '',
      description: '',
      goalAmount: '',
      category: 'Medical',
      image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400'
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.title && formData.description && formData.goalAmount) {
        createCampaign({
          ...formData,
          goalAmount: parseFloat(formData.goalAmount),
          documents: ['id_proof.pdf', 'supporting_docs.pdf']
        });
      }
    };

    return (
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Create New Campaign</h2>
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Campaign Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="e.g., Medical Emergency - Heart Surgery"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option>Medical</option>
                <option>Education</option>
                <option>Emergency</option>
                <option>Community</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none h-32"
                placeholder="Describe your situation and why you need support..."
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">Goal Amount (₹)</label>
              <input
                type="number"
                value={formData.goalAmount}
                onChange={(e) => setFormData({...formData, goalAmount: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                placeholder="50000"
                required
              />
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
              <div className="flex items-start">
                <Upload className="w-6 h-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Document Upload (Simulated)</h4>
                  <p className="text-sm text-gray-600 mb-3">Required documents: ID Proof, Supporting Documents</p>
                  <button
                    type="button"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                  >
                    Upload Documents
                  </button>
                  <p className="text-xs text-green-600 mt-2">✓ Documents ready for upload</p>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-lg font-bold text-lg"
            >
              Submit for Verification
            </button>
          </form>
        </div>
      </div>
    );
  };

  const MyCampaignsView = () => {
    const myCampaigns = campaigns.filter(c => c.beneficiaryId === currentUser.id);

    return (
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">My Campaigns</h2>
          <button
            onClick={() => setActiveView('create-campaign')}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
          >
            + Create Campaign
          </button>
        </div>

        {myCampaigns.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">You haven't created any campaigns yet</p>
            <button
              onClick={() => setActiveView('create-campaign')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Create Your First Campaign
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {myCampaigns.map((campaign) => {
              const progress = (campaign.currentAmount / campaign.goalAmount) * 100;
              const campaignDonations = donations.filter(d => d.campaignId === campaign.id);
              
              return (
                <div key={campaign.id} className="bg-white rounded-xl shadow-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-gray-800">{campaign.title}</h3>
                        {campaign.status === 'verified' && (
                          <span className="flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Verified
                          </span>
                        )}
                        {campaign.status === 'pending' && (
                          <span className="flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                            <Clock className="w-4 h-4 mr-1" />
                            Pending
                          </span>
                        )}
                        {campaign.status === 'rejected' && (
                          <span className="flex items-center bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                            <AlertCircle className="w-4 h-4 mr-1" />
                            Rejected
                          </span>
                        )}
                      </div>
                      <p className="text-gray-600">{campaign.description}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 mb-4">
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Raised</div>
                      <div className="text-2xl font-bold text-blue-600">₹{campaign.currentAmount.toLocaleString()}</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Goal</div>
                      <div className="text-2xl font-bold text-green-600">₹{campaign.goalAmount.toLocaleString()}</div>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Donors</div>
                      <div className="text-2xl font-bold text-purple-600">{campaignDonations.length}</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full"
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{progress.toFixed(1)}% funded</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  const AdminView = () => {
    const allPending = campaigns.filter(c => c.status === 'pending');
    const verifiedCount = campaigns.filter(c => c.status === 'verified').length;
    const totalRaised = campaigns.reduce((sum, c) => sum + c.currentAmount, 0);

    return (
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h2>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-1">{campaigns.length}</div>
            <div className="text-blue-100">Total Campaigns</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-1">{verifiedCount}</div>
            <div className="text-green-100">Verified</div>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-1">{allPending.length}</div>
            <div className="text-yellow-100">Pending Review</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-1">₹{totalRaised.toLocaleString()}</div>
            <div className="text-purple-100">Total Raised</div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-4">Pending Verifications</h3>
        
        {allPending.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <p className="text-gray-600">No pending verifications. All campaigns reviewed!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {allPending.map((campaign) => (
              <div key={campaign.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{campaign.title}</h3>
                    <p className="text-gray-600 mb-2">by {campaign.beneficiaryName}</p>
                    <p className="text-gray-700">{campaign.description}</p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold">
                    Pending
                  </span>
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Category</div>
                    <div className="font-bold text-gray-800">{campaign.category}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Goal Amount</div>
                    <div className="font-bold text-gray-800">₹{campaign.goalAmount.toLocaleString()}</div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="text-sm text-gray-600 mb-1">Submitted</div>
                    <div className="font-bold text-gray-800">{campaign.createdAt.toLocaleDateString()}</div>
                  </div>
                </div>

                <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-blue-600" />
                    Submitted Documents
                  </h4>
                  <div className="flex gap-2">
                    {campaign.documents.map((doc, idx) => (
                      <span key={idx} className="bg-white border-2 border-blue-300 px-3 py-1 rounded-lg text-sm text-gray-700">
                        📄 {doc}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => verifyCampaign(campaign.id)}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center"
                  >
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Approve Campaign
                  </button>
                  <button
                    onClick={() => rejectCampaign(campaign.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center"
                  >
                    <AlertCircle className="w-5 h-5 mr-2" />
                    Reject Campaign
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">All Verified Campaigns</h3>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Campaign</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Beneficiary</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Raised</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Goal</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {campaigns.filter(c => c.status === 'verified').map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">{campaign.title}</div>
                      <div className="text-sm text-gray-500">{campaign.category}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{campaign.beneficiaryName}</td>
                    <td className="px-6 py-4 font-semibold text-green-600">₹{campaign.currentAmount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-700">₹{campaign.goalAmount.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="flex items-center text-green-600 text-sm font-semibold">
                        <CheckCircle className="w-4 h-4 mr-1" />
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <Heart className="w-8 h-8 text-red-500 mr-2" />
              <h1 className="text-2xl font-bold text-gray-800">KindFund</h1>
            </div>
            
            {currentUser ? (
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-4">
                  {currentUser.role === 'donor' && (
                    <button
                      onClick={() => setActiveView('campaigns')}
                      className={`px-4 py-2 rounded-lg font-semibold ${activeView === 'campaigns' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      Browse Campaigns
                    </button>
                  )}
                  {currentUser.role === 'beneficiary' && (
                    <>
                      <button
                        onClick={() => setActiveView('my-campaigns')}
                        className={`px-4 py-2 rounded-lg font-semibold ${activeView === 'my-campaigns' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
                      >
                        My Campaigns
                      </button>
                      <button
                        onClick={() => setActiveView('create-campaign')}
                        className={`px-4 py-2 rounded-lg font-semibold ${activeView === 'create-campaign' ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`}
                      >
                        Create Campaign
                      </button>
                    </>
                  )}
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => setActiveView('admin')}
                      className={`px-4 py-2 rounded-lg font-semibold ${activeView === 'admin' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      Admin Dashboard
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-800">{currentUser.name}</div>
                    <div className="text-xs text-gray-500 capitalize">{currentUser.role}</div>
                  </div>
                  <button
                    onClick={logout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-gray-600 font-semibold">Transparent Crowdfunding Platform</div>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {activeView === 'home' && <HomeView />}
        {activeView === 'campaigns' && <CampaignsView />}
        {activeView === 'create-campaign' && <CreateCampaignView />}
        {activeView === 'my-campaigns' && <MyCampaignsView />}
        {activeView === 'admin' && <AdminView />}
      </div>

      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center mb-4">
            <Heart className="w-6 h-6 text-red-500 mr-2" />
            <span className="text-xl font-bold">KindFund</span>
          </div>
          <p className="text-gray-400 mb-2">Transparent crowdfunding for verified causes</p>
          <p className="text-gray-500 text-sm">Built with React + Express + Firebase</p>
        </div>
      </footer>
    </div>
  );
};

export default KindFundPrototype;