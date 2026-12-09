from fastapi import APIRouter, Depends

from app.api.v1.auth import current_user

router = APIRouter(prefix="/overview", tags=["overview"])


@router.get("")
async def overview(_: dict = Depends(current_user)):
    """M0: there are no job, application or salary tables yet, so everything is genuinely empty.
    Real aggregates arrive with milestones M2 (jobs) and M5 (applications)."""
    return {
        "has_data": False,
        "jobs_by_seniority": {"junior": None, "mid": None, "senior": None},
        "vacancies": {"total": None, "delta": None, "daily": []},
        "response_index": {"value": None, "offers": None, "responses": None},
        "salary_trend": [],
        "jobs": [],
    }
