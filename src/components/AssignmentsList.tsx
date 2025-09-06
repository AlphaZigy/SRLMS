import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { fetchAssignments } from "../redux/assignmentsSlice";
import CircularProgress from "@mui/material/CircularProgress";

const AssignmentsList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector((state: RootState) => state.assignments);

  useEffect(() => {
    dispatch(fetchAssignments());
  }, [dispatch]);

  if (loading) return <CircularProgress />;
  if (error) return <div>{error}</div>;
  return (
    <ul>
      {items.map((a: any) => (
        <li key={a.id}>{a.title}</li>
      ))}
    </ul>
  );
};

export default AssignmentsList;