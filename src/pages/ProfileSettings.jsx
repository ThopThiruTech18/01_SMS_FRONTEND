import { useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { changeMyPassword, updateMyProfile } from '../services/authService';
import { getErrorMessage } from '../utils/validation';

export default function ProfileSettings() {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ displayName: '', email: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    setProfile({ displayName: user?.displayName || '', email: user?.email || '' });
  }, [user]);

  const saveProfile = async (event) => {
    event.preventDefault();
    setSavingProfile(true);
    try {
      const updated = await updateMyProfile(profile);
      setUser(updated);
      toast.success('Profile updated.');
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    setSavingPassword(true);
    try {
      await changeMyPassword(passwords);
      setPasswords({ currentPassword: '', newPassword: '' });
      logout();
      toast.success('Password changed. Please sign in again.');
      navigate('/login', { replace: true });
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="page narrow-page">
      <div className="page-heading">
        <div><p className="eyebrow">Account</p><h1>Profile / Settings</h1></div>
      </div>
      <section className="panel settings-section">
        <div className="panel-header"><h2>Administrator profile</h2></div>
        <Form className="settings-form" onSubmit={saveProfile}>
          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control value={user?.username || ''} readOnly />
            <Form.Text>Username is managed by your administrator setup.</Form.Text>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Display name</Form.Label>
            <Form.Control
              value={profile.displayName}
              maxLength={100}
              required
              onChange={(event) => setProfile({ ...profile, displayName: event.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={profile.email}
              maxLength={150}
              required
              onChange={(event) => setProfile({ ...profile, email: event.target.value })}
            />
          </Form.Group>
          <div className="form-actions">
            <Button type="submit" disabled={savingProfile}>{savingProfile ? 'Saving...' : 'Save Profile'}</Button>
          </div>
        </Form>
      </section>
      <section className="panel settings-section">
        <div className="panel-header"><h2>Change password</h2></div>
        <Form className="settings-form" onSubmit={savePassword}>
          <Form.Group className="mb-3">
            <Form.Label>Current password</Form.Label>
            <Form.Control
              type="password"
              autoComplete="current-password"
              value={passwords.currentPassword}
              required
              onChange={(event) => setPasswords({ ...passwords, currentPassword: event.target.value })}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>New password</Form.Label>
            <Form.Control
              type="password"
              autoComplete="new-password"
              minLength={12}
              maxLength={72}
              value={passwords.newPassword}
              required
              onChange={(event) => setPasswords({ ...passwords, newPassword: event.target.value })}
            />
            <Form.Text>Use at least 12 characters.</Form.Text>
          </Form.Group>
          <div className="form-actions">
            <Button type="submit" disabled={savingPassword}>
              {savingPassword ? 'Updating...' : 'Change Password'}
            </Button>
          </div>
        </Form>
      </section>
    </div>
  );
}
