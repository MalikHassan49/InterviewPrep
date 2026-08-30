import { CircleCheckBig, FileText, Mail, MapPin, PenLine, RefreshCcw, Save, Target, User, X } from 'lucide-react';
import Header from '../../components/Dashboard/Header/Header';
import Sidebar from '../../components/Dashboard/Sidebar/Sidebar';
import './Profile.css';
import { useEffect, useState } from 'react';
import { changePassword, getProfile, updateProfile } from '../../services/profile.service';
import Loader from '../../components/Loader/Loader';
import toast from 'react-hot-toast';

function Profile() {
  const [addSkill, setAddSkill] = useState(false);
  const [skills, setSkills] = useState([]);
  const [skill, setSkill] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [desiredRole, setDesiredRole] = useState("");
  const [targetCompanies, setTargetCompanies] = useState("");
  const [salaryRange, setSalaryRange] = useState("");
  const [professionalSummary, setProfessionalSummary] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [profileUpdate, setProfileUpdate] = useState(false);
  const [profile, setProfile] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await getProfile();
      console.log("Get Profile Response: ", response);
      const data = response.data.profile;
      setProfile(response.data);

      setFirstName(data.firstName || "");
      setLastName(data.lastName || "");
      setEmail(data.email || "");
      setPhone(data.phone || "");
      setLocation(data.location || "");
      setJobTitle(data.jobTitle || "");
      setSkills(data.skills || []);
      setDesiredRole(data.desiredRole || "");
      setTargetCompanies(data.targetCompanies || "");
      setSalaryRange(data.expectedSalaryRange || "");
      setProfessionalSummary(data.professionalSummary || "");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProfile();
  }, [])


  if (loading) {
    return <Loader />
  }

  const handleAddSkill = () => {
    console.log("Button Clicked");
    setAddSkill(true);
  }

  const handleAdd = () => {
    if (!skill.trim()) return;

    setSkills([...skills, skill]);
    setSkill("");
    setAddSkill(false);
  }

  const handleCancelSkill = () => {
    setSkill("");
    setAddSkill(false);
  }

  const handleSaveChanges = async () => {
    try {

      if (currentPassword.trim() &&
        newPassword.trim() &&
        confirmNewPassword.trim()
      ) {
        const passwordResponse = await changePassword({
          currentPassword,
          newPassword,
          confirmNewPassword
        });

        console.log("Password Response: ", passwordResponse);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmNewPassword("");
      }


      const profileData = {
        firstName,
        lastName,
        email,
        phone,
        location,
        jobTitle,
        professionalSummary,
        skills,
        desiredRole,
        targetCompanies,
        expectedSalaryRange: salaryRange
      };

      setProfileUpdate(true);

      const response = await updateProfile(profileData);
      console.log("Profile Response: ", response);
      // get latest profile from backend
      await fetchProfile();
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message);
      console.log(error);
    } finally {
      setProfileUpdate(false);
    }
  }

  return (
    <div className="profile-container">
      <Sidebar />
      <main>
        <Header />
        <section className='profile-section'>
          <div className='profile-main-heading-container'>
            <h2>Profile</h2>
            <p>Manage your information, skills, and interview preferences.</p>
          </div>
          {/* user info container */}
          <div className='user-info-container'>
            {/* first container */}
            <div className='user-info-left-container'>
              <div className='user-info-inner-left-container'>
                <p>HR</p>
              </div>
              <div className='user-info-inner-right-container'>
                <div>
                  <h3>{profile?.profile?.firstName} {profile?.profile?.lastName}</h3>
                </div>
                <div className='user-role'>
                  <p>{profile?.profile?.desiredRole || "Software Engineer"}</p>
                </div>
                <div className='user-email-and-city-conatiner'>
                  <div className='user-mail-container'>
                    <Mail className='mail-icon' />
                    {profile?.email || "abc@gmail.com"}
                  </div>
                  <div className='user-city-container'>
                    <MapPin className='mappin-icon' />
                    <p>{profile?.profile?.location || "Pakistan"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* resume container */}
          <div className='user-profile-resume-container'>
            <div className='user-profile-resume-upper-container'>
              <FileText className='profile-filetext-icon' />
              <p>Resume</p>
            </div>
            <div className='user-profile-resume-lower-container'>
              <div className='user-profile-resume-lower-leftside-container'>
                <div className='user-profile-resume-lower-inner-left-container'>
                  <FileText className='user-profile-filetext-icon' />
                </div>
                <div className='user-profile-lower-inner-right-container'>
                  <div className='resume-name truncate-filename' title={profile?.resume?.originalName}>{profile?.resume?.originalName}</div>
                  <div>
                    <p className='resume-upload-date'>Uploaded {
                      new Date(profile?.resume?.uploadedAt).toLocaleString()
                    } . ATS Score {profile?.analysis?.atsScore || 0}/100</p>
                  </div>
                </div>
              </div>
              <div className='user-profile-resume-lower-rightside-container'>
                <CircleCheckBig className='user-profile-circle-check-icon' />
                <p>{profile?.analysis?.status}</p>
              </div>
            </div>
          </div>
          {/* form container */}
          <div className='user-form-container'>
            <div className='user-form-upper-container'>
              <User className='user-form-icon' />
              <p>Personal Information</p>
            </div>
            <form>
              {/* username */}
              <div className='form-username-container'>
                <div className='first-name-container'>
                  <label htmlFor="first-name">FIRST NAME</label>
                  <input
                    value={firstName || ""}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                    }}
                    type="text"
                    name='first-name'
                  />
                </div>
                <div className='second-name-container'>
                  <label htmlFor="last-name">SECOND NAME</label>
                  <input
                    value={lastName || ""}
                    onChange={(e) => {
                      setLastName(e.target.value);
                    }}
                    type="text"
                    name='last-name'
                  />
                </div>
              </div>
              {/* phone and email container */}
              <div className='form-email-phone-container'>
                <div className='form-email-container'>
                  <label htmlFor="email">Email</label>
                  <input
                    readOnly
                    value={profile?.email}
                    type="email"
                    name='email'
                  />
                </div>
                <div className='form-phone-container'>
                  <label htmlFor="phone">Phone</label>
                  <input
                    value={phone || ""}
                    onChange={(e) => {
                      setPhone(e.target.value);
                    }}
                    type="tel"
                    name='phone'
                  />
                </div>
              </div>
              {/* city and job container */}
              <div className='form-city-job-container'>
                <div className='form-city-container'>
                  <label htmlFor="city">LOCATION</label>
                  <input
                    value={location || ""}
                    onChange={(e) => {
                      setLocation(e.target.value);
                    }}
                    type="text"
                    name='city'
                  />
                </div>
                <div className='form-job-container'>
                  <label htmlFor="phone">JOB TITLE</label>
                  <input
                    value={jobTitle || ""}
                    onChange={(e) => {
                      setJobTitle(e.target.value);
                    }}
                    type="text"
                    name='job'
                  />
                </div>
              </div>
              {/* textarea */}
              <div className='professional-summary-container'>
                <label htmlFor="summary">Profesinal Summary</label>
                <textarea
                  value={professionalSummary || ""}
                  onChange={(e) => {
                    setProfessionalSummary(e.target.value);
                  }}
                  name="summary"
                  id="summary"
                ></textarea>
              </div>
            </form>
          </div>
          {/* skills container */}
          <div className='skills-container'>
            <div className='skills-upper-container'>
              <div>Skills</div>
              <div
                onClick={handleAddSkill}
                className='skill-btn-container'>
                <button>+ Add Skill</button>
              </div>
            </div>
            {/* add skill container */}
            {
              addSkill && (
                <div className='add-skill-container'>
                  <div className='skill-input-container'>
                    <input
                      value={skill}
                      onChange={(e) => {
                        setSkill(e.target.value);
                      }}
                      type="text"
                      placeholder='e.g., Next.js' />
                  </div>
                  <div className='add-cancel-btn-container'>
                    <div
                      onClick={handleAdd}
                      className='add-btn-container'>
                      <button>Add</button>
                    </div>
                    <div className='skill-cancel-btn-container'>
                      <button
                        onClick={handleCancelSkill}
                      >
                        <X className='x-icon' />
                      </button>
                    </div>
                  </div>
                </div>
              )
            }
            <div className='skills-lower-container'>
              {
                skills.map((skill, index) => (
                  <div
                    key={index}
                    className='skill'>
                    <p>{skill}</p>
                  </div>
                ))
              }
            </div>
          </div>
          {/* target role */}
          <div className='target-role-container'>
            <div className='target-role-upper-container'>
              <Target className='target-icon' />
              Target
            </div>
            {/* role container */}
            <div className='target-role-lower-container'>
              <div className='user-role-container'>
                <label htmlFor="role">DESIRED ROLE</label>
                <input
                  value={desiredRole}
                  onChange={(e) => {
                    setDesiredRole(e.target.value);
                  }}
                  type="text"
                  name='role'
                />
              </div>
              <div className='user-desire-company-container'>
                <label htmlFor="company">TARGET COMPANIES</label>
                <input
                  value={targetCompanies}
                  onChange={(e) => {
                    setTargetCompanies(e.target.value);
                  }}
                  type="text"
                  name='company'
                  placeholder='e.g., Google, Microsoft, Amazon' />
              </div>
              <div className='user-salary-range-container'>
                <label htmlFor="salary">EXPECTED SALARY RANGE</label>
                <input
                  value={salaryRange}
                  onChange={(e) => {
                    setSalaryRange(e.target.value);
                  }}
                  type="text"
                  name='salary'
                />
              </div>
            </div>
          </div>
          {/* password container */}
          <div className='user-profile-password-container'>
            <div className='user-password-upper-container'>
              <p>Change Password</p>
            </div>
            <div className='user-password-lower-container'>
              <div className='user-profile-current-password-container'>
                <label htmlFor="password">CURRENT PASSWORD</label>
                <input
                  value={currentPassword}
                  onChange={(e) => {
                    setCurrentPassword(e.target.value);
                  }}
                  type="password"
                  placeholder='Enter current password'
                />
              </div>
              <div className='user-profile-new-password-container'>
                <label htmlFor="password">NEW PASSWORD</label>
                <input
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                  }}
                  type="password"
                  placeholder='Enter new password'
                />
              </div>
              <div className='user-profile-confirm-new-password-container'>
                <label htmlFor="password">CONFIRM NEW  PASSWORD</label>
                <input
                  value={confirmNewPassword}
                  onChange={(e) => {
                    setConfirmNewPassword(e.target.value);
                  }}
                  type="password"
                  placeholder='Confirm new password'
                />
              </div>
            </div>
          </div>
          <div className='save-changes-and-cancel-btn-container'>
            {
              profileUpdate ? (
                <div
                  className='save-changes-btn'>
                  <RefreshCcw className='save-changes-icon save-refresh-ccw-icon' />
                  <button>Saving...</button>
                </div>
              ) : (
                <div
                  onClick={handleSaveChanges}
                  className='save-changes-btn'>
                  <Save className='save-changes-icon' />
                  <button>Save Changes</button>
                </div>
              )
            }
            <div className='cancel-btn-container'>
              <button>Cancel</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Profile
