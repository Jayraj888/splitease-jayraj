import React, { useState } from "react";

function AddMoreUser({ onCreateGroup }) {
  const [groupName, setGroupName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Trip");
  const [memberInput, setMemberInput] = useState("");
  const [members, setMembers] = useState([]);
  const [error, setError] = useState("");

  const handleAddMember = () => {
    const trimmed = memberInput.trim();
    if (!trimmed) return;

    if (members.length >= 6) {
      setError("You can add up to 6 members only.");
      return;
    }

    if (members.some((m) => m.toLowerCase() === trimmed.toLowerCase())) {
      setError("This member is already in the group.");
      return;
    }

    setMembers([...members, trimmed]);
    setMemberInput("");
    setError("");
  };

  const handleRemoveMember = (nameToRemove) => {
    setMembers(members.filter((name) => name !== nameToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!groupName.trim()) {
      setError("Please enter a group name.");
      return;
    }

    if (members.length < 2) {
      setError("Please add at least 2 members (up to 6).");
      return;
    }

    setError("");
    const newGroup = {
      groupName: groupName.trim(),
      description: description.trim(),
      category,
      members,
    };

    if (onCreateGroup) {
      onCreateGroup(newGroup);
    }
  };

  return (
    <div className="container mt-4">
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <h1>Create a Group</h1>
          <p>Start tracking shared expenses with roommates or friends</p>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-3">
          <label htmlFor="groupName" className="form-label">
            Group Name
          </label>
          <input
            type="text"
            className="form-control"
            id="groupName"
            placeholder="e.g., Goa Trip or Room 101"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="groupDescription" className="form-label">
            Description
          </label>
          <input
            type="text"
            className="form-control"
            id="groupDescription"
            placeholder="Short note about trip or hostel/hotel"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="groupCategory" className="form-label">
            Category
          </label>
          <select
            id="groupCategory"
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Trip">Trip</option>
            <option value="Hostel">Hostel / Hotel</option>
            <option value="Food">Food</option>
            <option value="Stay">Stay</option>
          </select>
        </div>

        <div className="mb-3">
          <label htmlFor="memberInput" className="form-label">
            Add Group Members ({members.length}/6, min 2)
          </label>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              id="memberInput"
              placeholder="Enter name (e.g., Aman)"
              value={memberInput}
              onChange={(e) => setMemberInput(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleAddMember}
            >
              Add
            </button>
          </div>

          <div className="mt-2 d-flex flex-wrap gap-2">
            {members.map((member) => (
              <span key={member} className="badge bg-secondary p-2">
                {member}{" "}
                <button
                  type="button"
                  className="btn-close btn-close-white ms-1"
                  style={{ fontSize: "0.65rem" }}
                  aria-label="Remove"
                  onClick={() => handleRemoveMember(member)}
                ></button>
              </span>
            ))}
          </div>
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddMoreUser;